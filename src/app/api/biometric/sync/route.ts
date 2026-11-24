import { NextRequest, NextResponse } from 'next/server';
import { loadPunches, savePunches } from '@/lib/biometricStore';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('x-biometric-secret') || req.headers.get('x-admin-key');
    const expectedSecret = process.env.BIOMETRIC_API_SECRET || 'goinfi_secure_zk_secret_2026';

    // Strictly enforce secret header authentication
    if (!authHeader || authHeader !== expectedSecret) {
      return NextResponse.json({ error: 'Unauthorized: Missing or invalid biometric secret key' }, { status: 401 });
    }

    const body = await req.json();
    const { logs, device_ip } = body;

    if (!Array.isArray(logs)) {
      return NextResponse.json({ error: 'Payload must contain a `logs` array' }, { status: 400 });
    }

    const syncTime = new Date().toISOString();
    const deviceIp = device_ip || '10.1.2.216';

    // Strictly validate and filter punch logs: reject binary noise, garbled PINs, test pins (1, 2, 999), or corrupted pre-2024 timestamps
    const validLogs = logs.filter(log => {
      const pin = String(log.user_id || log.biometric_pin || '').trim();
      if (pin === '1' || pin === '2' || pin === '999') return false;
      const isNumeric = /^\d+$/.test(pin) && parseInt(pin, 10) > 0 && parseInt(pin, 10) < 100000;
      const punchYear = new Date(log.punch_time).getFullYear();
      const isValidDate = !isNaN(punchYear) && punchYear >= 2024 && punchYear <= 2035;
      return isNumeric && isValidDate;
    });

    // Process and enrich punch logs (Pure In / Out system)
    const processed = validLogs.map(log => {
      return {
        ...log,
        processed_at: syncTime,
        late_minutes: 0,
        is_late: false
      };
    });

    const current = await loadPunches();
    
    // Deduplicate by biometric_pin + punch_time
    const existingKeys = new Set(current.logs.map(l => `${l.user_id || l.biometric_pin}_${l.punch_time}`));
    const newUnique = processed.filter(l => !existingKeys.has(`${l.user_id || l.biometric_pin}_${l.punch_time}`));

    const merged = [...newUnique, ...current.logs]
      .sort((a, b) => (b.punch_time || '').localeCompare(a.punch_time || ''))
      .slice(0, 5000);
    await savePunches(merged, syncTime, deviceIp);

    return NextResponse.json({
      success: true,
      message: 'Biometric punches processed and persisted to cloud successfully',
      processed_count: logs.length,
      new_unique_count: newUnique.length,
      device_ip: deviceIp,
      synced_at: syncTime
    });
  } catch (error) {
    console.error('Biometric Sync API Error:', error);
    return NextResponse.json(
      { error: 'Internal Server Error during biometric sync', details: String(error) },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const pin = url.searchParams.get('pin')?.trim();
    const limitParam = url.searchParams.get('limit');
    const limit = limitParam ? parseInt(limitParam, 10) : 2500;

    const current = await loadPunches();
    let sortedLogs = [...current.logs]
      .filter((l: any) => {
        const lPin = String(l.user_id || l.biometric_pin || '').trim();
        return lPin !== '1' && lPin !== '2' && lPin !== '999';
      })
      .sort((a, b) => (b.punch_time || '').localeCompare(a.punch_time || ''));

    if (pin) {
      // If PIN is requested (e.g. from mobile Staff Portal App), filter across ALL cached logs for this employee
      sortedLogs = sortedLogs.filter((l: any) => {
        const lPin = String(l.user_id || l.biometric_pin || '').trim();
        return lPin === pin || (pin === '100' && lPin === '1') || (pin === '1' && lPin === '100');
      });
    }

    return NextResponse.json({
      status: 'online',
      last_sync: current.lastSyncTime || new Date().toISOString(),
      device_ip: current.lastDeviceIp || '192.168.2.147',
      port: 4370,
      cached_logs_count: current.logs.length,
      filtered_logs_count: sortedLogs.length,
      recent_logs: sortedLogs.slice(0, pin ? 3000 : Math.min(limit, 3000))
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0'
      }
    });
  } catch (error) {
    console.error('Biometric GET API Error:', error);
    return NextResponse.json({ error: 'Failed to retrieve logs' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const authHeader = req.headers.get('x-biometric-secret') || req.headers.get('x-admin-key');
  const expectedSecret = process.env.BIOMETRIC_API_SECRET || 'goinfi_secure_zk_secret_2026';

  // Strictly enforce admin authentication to clear logs
  if (!authHeader || authHeader !== expectedSecret) {
    return NextResponse.json({ error: 'Unauthorized: Admin authentication required to clear logs' }, { status: 401 });
  }

  await savePunches([], new Date().toISOString(), '10.1.2.216');
  return NextResponse.json({
    success: true,
    message: 'All biometric punches cleared.'
  });
}
