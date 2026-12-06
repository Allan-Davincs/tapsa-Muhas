import Link from 'next/link';
import { LockKeyhole, ShieldAlert } from 'lucide-react';
import { getAdminSetupStatus } from '../../lib/adminSetup';

export function AdminLocked() {
  const { missingSettings, authEnabled } = getAdminSetupStatus();
  return <main className="flex min-h-screen items-center justify-center bg-mint/40 px-5 py-12">
    <section className="w-full max-w-2xl rounded-2xl border border-outline bg-white p-6 shadow-sm sm:p-9" aria-labelledby="admin-lock-title">
      <div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-xl bg-forest-950 text-white"><LockKeyhole className="h-6 w-6" /></span><div><p className="text-xs font-bold uppercase tracking-wider text-emerald-800">TAPSA MUHAS</p><h1 id="admin-lock-title" className="font-display text-2xl font-extrabold text-forest-950">Admin setup required</h1></div></div>
      <div role="status" className="mt-6 flex gap-3 rounded-xl border border-amber-700/20 bg-amber-50 p-4 text-sm leading-6 text-amber-950"><ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" /><p>The admin portal is locked. No credentials or browser-only login can grant access. Public pages remain available.</p></div>
      <div className="mt-6"><h2 className="font-display font-bold text-forest-950">Server configuration</h2>{missingSettings.length ? <><p className="mt-2 text-sm text-body-grey">Add these settings to the deployment environment (never to client-side code):</p><ul className="mt-3 grid gap-2 sm:grid-cols-2">{missingSettings.map((key) => <li key={key} className="rounded-lg border border-outline bg-mint/40 px-3 py-2 font-mono text-xs text-forest-950">{key}</li>)}</ul></> : <p className="mt-2 text-sm text-body-grey">Required Supabase and R2 settings are present.</p>}</div>
      <div className="mt-6 rounded-xl border border-outline p-4"><h2 className="font-display font-bold text-forest-950">Authentication and role checks</h2><p className="mt-2 text-sm leading-6 text-body-grey">{authEnabled ? 'The auth enable flag is set, but this project still has no trusted Supabase session verification or server-side role policy. The portal stays locked.' : 'A server-side authenticated session and role policy must be implemented before the portal can open.'}</p></div>
      <p className="mt-6 text-xs leading-5 text-body-grey">Do not add service keys to NEXT_PUBLIC variables. After configuration, implement and verify server-side session and role checks on every admin action before enabling access.</p>
      <Link href="/" className="mt-6 inline-flex min-h-11 items-center rounded-lg bg-forest-950 px-5 text-sm font-bold text-white">Return to public website</Link>
    </section>
  </main>;
}
