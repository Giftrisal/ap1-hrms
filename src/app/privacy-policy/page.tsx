import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy - AP1 Staff Portal',
  description: 'Official Privacy Policy for AP1 Television Mobile Staff Portal & HRMS',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
        
        {/* Header */}
        <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-700 to-indigo-600 flex items-center justify-center font-black text-xl text-white shadow-lg shadow-purple-600/30">
              AP1
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-purple-400 font-medium mt-0.5">
                AP1 Staff Portal (com.ap1hdtv.hr)
              </p>
            </div>
          </div>
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold bg-purple-950/80 border border-purple-700/50 text-purple-300">
            Effective Date: November 4, 2026
          </span>
        </div>

        {/* Intro */}
        <div className="bg-purple-950/30 border-l-4 border-purple-500 p-4 sm:p-5 rounded-r-2xl text-slate-300 text-sm sm:text-base leading-relaxed">
          Welcome to <strong>AP1 Staff Portal</strong> (&ldquo;the App&rdquo;). The App is developed and operated by{' '}
          <strong>Goinfi Ventures</strong> in official collaboration with <strong>Annapurna Media Network (AP1 HD Television)</strong>. 
          This Privacy Policy describes how we collect, use, process, and protect your personal and employment information when you use our mobile and web application.
        </div>

        {/* Section 1 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="w-1.5 h-5 bg-purple-500 rounded-full inline-block"></span>
            1. Scope and Application
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            This policy applies to all registered staff, employees, contractors, and authorized personnel of{' '}
            <strong>Annapurna Media Network / AP1 HD TV</strong> who access the AP1 Staff Portal application on Android, iOS, or via the web portal at{' '}
            <code className="text-purple-300 bg-slate-800 px-2 py-0.5 rounded">https://hr.ap1hdtv.com</code>.
          </p>
        </section>

        {/* Section 2 */}
        <section className="space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="w-1.5 h-5 bg-purple-500 rounded-full inline-block"></span>
            2. Information We Collect
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            To provide seamless human resource administration, staff attendance synchronization, and corporate notifications, we collect the following categories of information:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl space-y-2">
              <h3 className="font-semibold text-purple-300 text-sm">A. Account & Profile Info</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                <li>Full legal name and official employee ID.</li>
                <li>Corporate email address and phone number.</li>
                <li>Department, designation, shift allocation, and reporting manager.</li>
                <li>Profile photograph for internal staff directory.</li>
              </ul>
            </div>

            <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl space-y-2">
              <h3 className="font-semibold text-purple-300 text-sm">B. Attendance & Biometric Logs</h3>
              <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
                <li>Exact clock-in / clock-out timestamps synchronized with office hardware.</li>
                <li>Sick leave, annual leave, and field duty approval records.</li>
                <li>Hardware user enrollment reference IDs (Raw biometric facial/fingerprint models remain strictly on the physical hardware).</li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl space-y-2 mt-2">
            <h3 className="font-semibold text-purple-300 text-sm">C. Device, Location & Camera Permissions</h3>
            <ul className="text-xs sm:text-sm text-slate-300 space-y-1.5 list-disc list-inside">
              <li>
                <strong>Geolocation:</strong> When an employee explicitly taps to clock in or log a field duty event, the App may request one-time GPS coordinates to verify office presence. <em>We never track user location in the background or continuously.</em>
              </li>
              <li>
                <strong>Camera Access:</strong> Used strictly when the employee captures a live photo for attendance proof or updates their profile picture.
              </li>
              <li>
                <strong>Technical Diagnostics:</strong> Device model, OS version, and crash diagnostics to ensure optimal system stability.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 3 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="w-1.5 h-5 bg-purple-500 rounded-full inline-block"></span>
            3. How We Use Your Information
          </h2>
          <ul className="text-sm sm:text-base text-slate-300 space-y-2 list-disc list-inside leading-relaxed">
            <li>Accurate recording of daily work hours, attendance, and overtime.</li>
            <li>Processing official leave applications and out-of-office field duty logs.</li>
            <li>Generating monthly payroll, salary slips, and attendance compliance reports.</li>
            <li>Delivering corporate administrative notifications and operational alerts.</li>
            <li>Securing employee accounts against unauthorized system access.</li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="w-1.5 h-5 bg-purple-500 rounded-full inline-block"></span>
            4. Data Sharing & Zero Monetization
          </h2>
          <div className="bg-emerald-950/40 border border-emerald-600/40 p-4 rounded-2xl text-emerald-300 text-sm font-medium">
            🛡️ <strong>Zero Data Sale Policy:</strong> We do NOT sell, rent, lease, or monetize employee personal information to third parties, advertising networks, or data brokers under any circumstances.
          </div>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Data is shared exclusively on a need-to-know basis with authorized HR personnel and management of Annapurna Media Network, and technical database administrators at Goinfi Ventures under strict confidentiality obligations.
          </p>
        </section>

        {/* Section 5 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="w-1.5 h-5 bg-purple-500 rounded-full inline-block"></span>
            5. Data Security & Retention
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            All data in transit is protected using enterprise-grade TLS 1.3 / HTTPS encryption. Records are retained for the duration of the employee&rsquo;s tenure with Annapurna Media Network and as required by Nepalese labor regulations.
          </p>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            <strong>Account Deletion:</strong> If an employee leaves the company or wishes to request deletion of their account and personal profile, they may submit a verified request to HR at{' '}
            <code className="text-purple-300 bg-slate-800 px-2 py-0.5 rounded">hr@ap1hdtv.com</code> or{' '}
            <code className="text-purple-300 bg-slate-800 px-2 py-0.5 rounded">contact@goinfi.biz</code>.
          </p>
        </section>

        {/* Section 6 */}
        <section className="space-y-3">
          <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <span className="w-1.5 h-5 bg-purple-500 rounded-full inline-block"></span>
            6. Contact Information
          </h2>
          <div className="bg-slate-950/80 border border-slate-800 p-5 rounded-2xl space-y-2 text-sm text-slate-300">
            <p><strong>App Operator:</strong> Goinfi Ventures / Annapurna Media Network (AP1 HD TV)</p>
            <p><strong>Address:</strong> Nagarjun Municipality-9, Kathmandu, Nepal / AP1 Tower, Kathmandu, Nepal</p>
            <p><strong>Official HR Email:</strong> <a href="mailto:hr@ap1hdtv.com" className="text-purple-400 hover:underline">hr@ap1hdtv.com</a></p>
            <p><strong>Developer Email:</strong> <a href="mailto:contact@goinfi.biz" className="text-purple-400 hover:underline">contact@goinfi.biz</a> / <a href="mailto:giftrisal@gmail.com" className="text-purple-400 hover:underline">giftrisal@gmail.com</a></p>
            <p><strong>Phone:</strong> +977 9715400400</p>
            <p><strong>Portal URL:</strong> <a href="https://hr.ap1hdtv.com" target="_blank" rel="noreferrer" className="text-purple-400 hover:underline">https://hr.ap1hdtv.com</a></p>
          </div>
        </section>

        {/* Footer */}
        <div className="border-t border-slate-800 pt-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>&copy; 2026 AP1 HD Television &amp; Goinfi Ventures. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/portal" className="text-purple-400 hover:underline">Staff Portal</Link>
            <Link href="/login" className="text-purple-400 hover:underline">Sign In</Link>
          </div>
        </div>

      </div>
    </div>
  );
}
