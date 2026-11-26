import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import { FieldDutyRequest } from '@/lib/types';

export const dynamic = 'force-dynamic';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://ignoatjmfuhdxrmjycpp.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-service-role-key-for-standalone-fallback';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false }
});

const SUPABASE_FIELD_DUTIES_ID = 'goinfi-system-ap1-field-duties';

function getTmpCachePath(): string {
  try {
    const dataDir = path.join(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      try { fs.mkdirSync(dataDir, { recursive: true }); } catch {}
    }
    return path.join(dataDir, 'ap1_field_duties_v1.json');
  } catch {}
  const tmpDir = process.env.TEMP || process.env.TMP || '/tmp';
  return path.join(tmpDir, 'ap1_field_duties_v1.json');
}

let memoryDutyCache: { requests: FieldDutyRequest[]; lastFetched: number } | null = null;

async function loadFieldDuties(forceRefresh = false): Promise<FieldDutyRequest[]> {
  const now = Date.now();
  if (!forceRefresh && memoryDutyCache && now - memoryDutyCache.lastFetched < 5000) {
    return memoryDutyCache.requests;
  }

  // 1. Fetch from Supabase Cloud
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*')
      .eq('id', SUPABASE_FIELD_DUTIES_ID)
      .maybeSingle();

    if (!error && data?.content?.[0]) {
      const payload = data.content[0];
      const requests = Array.isArray(payload.requests) ? payload.requests : [];
      memoryDutyCache = { requests, lastFetched: now };

      try {
        fs.writeFileSync(getTmpCachePath(), JSON.stringify({ requests }, null, 2), 'utf-8');
      } catch {}

      return requests;
    }
  } catch (err) {
    console.warn('[FieldDuty API] Supabase read note:', err);
  }

  // 2. Fallback to local cache
  try {
    const p = getTmpCachePath();
    const fallbackP = '/tmp/ap1_field_duties_v1.json';
    const filePath = fs.existsSync(p) ? p : (fs.existsSync(fallbackP) ? fallbackP : null);
    if (filePath) {
      const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      if (content && Array.isArray(content.requests)) {
        memoryDutyCache = { requests: content.requests, lastFetched: now };
        return content.requests;
      }
    }
  } catch {}

  return [];
}

async function saveFieldDuties(requests: FieldDutyRequest[]): Promise<void> {
  memoryDutyCache = { requests, lastFetched: Date.now() };

  // 1. Save to local file
  try {
    const raw = JSON.stringify({ requests }, null, 2);
    fs.writeFileSync(getTmpCachePath(), raw, 'utf-8');
    try {
      fs.writeFileSync('/tmp/ap1_field_duties_v1.json', raw, 'utf-8');
    } catch {}
  } catch (err) {
    console.error('[FieldDuty API] Local save error:', err);
  }

  // 2. Save to Supabase Cloud
  try {
    await supabase.from('articles').upsert({
      id: SUPABASE_FIELD_DUTIES_ID,
      slug: 'goinfi-field-duties-ap1',
      title: 'AP1 Field Duty and Mobile Attendance Requests',
      category: 'system_config',
      content: [{ requests, updatedAt: new Date().toISOString() }]
    });
  } catch (err) {
    console.error('[FieldDuty API] Supabase save error:', err);
  }
}

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const employeeId = url.searchParams.get('employee_id');
    const pin = url.searchParams.get('pin');
    const status = url.searchParams.get('status');
    const date = url.searchParams.get('date');

    const allRequests = await loadFieldDuties();
    let filtered = [...allRequests];

    if (employeeId) {
      filtered = filtered.filter(r => r.employee_id === employeeId);
    }
    if (pin) {
      filtered = filtered.filter(r => String(r.employee_pin).trim() === pin || r.employee_id === pin || r.employee_id === `emp-${pin}`);
    }
    if (status) {
      filtered = filtered.filter(r => r.status === status);
    }
    if (date) {
      filtered = filtered.filter(r => r.start_date === date || r.end_date === date);
    }

    filtered.sort((a, b) => (b.applied_at || '').localeCompare(a.applied_at || ''));

    return NextResponse.json({
      success: true,
      count: filtered.length,
      requests: filtered
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate'
      }
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to fetch field duties', details: String(err) }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { 
      employee_id, 
      employee_pin, 
      employee_name, 
      employee_photo, 
      department_name, 
      type, 
      start_date, 
      end_date, 
      start_time, 
      end_time, 
      location, 
      purpose, 
      status, 
      remarks,
      return_to_office,
      checkout_source
    } = body;

    if (!employee_id || !start_date) {
      return NextResponse.json({ error: 'Missing required fields: employee_id and start_date' }, { status: 400 });
    }

    const current = await loadFieldDuties(true);
    const newReq: FieldDutyRequest = {
      id: body.id || `fdr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      employee_id,
      employee_pin: employee_pin ? String(employee_pin).trim() : undefined,
      employee_name: employee_name || 'Staff',
      employee_photo,
      department_name,
      type: type || 'FIELD_VISIT',
      start_date,
      end_date: end_date || start_date,
      start_time,
      end_time,
      location: location || 'Mobile / Field',
      purpose: purpose || 'Field Duty / Mobile Attendance',
      status: status || 'pending', // ALWAYS pending until explicitly approved by Admin
      applied_at: new Date().toISOString(),
      remarks,
      return_to_office: Boolean(return_to_office),
      checkout_source: checkout_source || (return_to_office ? 'biometric' : 'portal')
    };

    const updated = [newReq, ...current.filter(r => r.id !== newReq.id)];
    await saveFieldDuties(updated);

    return NextResponse.json({
      success: true,
      message: 'Field duty / mobile attendance request submitted successfully',
      request: newReq
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to create field duty', details: String(err) }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, approved_by, remarks, end_time } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'Missing required fields: id and status' }, { status: 400 });
    }

    if (status !== 'approved' && status !== 'rejected' && status !== 'pending') {
      return NextResponse.json({ error: 'Invalid status. Must be approved, rejected, or pending' }, { status: 400 });
    }

    const current = await loadFieldDuties(true);
    let target: FieldDutyRequest | null = null;

    const updated = current.map(r => {
      if (r.id === id) {
        target = {
          ...r,
          status,
          approved_by: status === 'approved' ? (approved_by || 'Admin') : r.approved_by,
          approved_at: status === 'approved' ? new Date().toISOString() : r.approved_at,
          remarks: remarks || r.remarks,
          end_time: end_time || r.end_time
        };
        return target;
      }
      return r;
    });

    if (!target) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }

    await saveFieldDuties(updated);

    return NextResponse.json({
      success: true,
      message: `Request status updated to ${status}`,
      request: target
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update field duty', details: String(err) }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing id query parameter' }, { status: 400 });
    }

    const current = await loadFieldDuties(true);
    const filtered = current.filter(r => r.id !== id);

    if (filtered.length === current.length) {
      return NextResponse.json({ error: 'Request not found' }, { status: 404 });
    }

    await saveFieldDuties(filtered);

    return NextResponse.json({
      success: true,
      message: 'Request deleted successfully'
    });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete field duty', details: String(err) }, { status: 500 });
  }
}
