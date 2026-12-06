import Link from 'next/link';
import { LockKeyhole } from 'lucide-react';
import { consoleEmail, consolePath } from '../../lib/adminAuth';

function getErrorMessage(error?: string) {
  switch (error) {
    case 'account': return 'This Google account doesn’t have access to the console.';
    case 'unavailable': return 'Google sign-in is unavailable. Try again after checking the Supabase Google provider.';
    case 'sign-in': return 'We couldn’t complete Google sign-in. Please try again.';
    default: return null;
  }
}

export function AdminLoginPage({ setupIssues, error }: { setupIssues: string[]; error?: string }) {
  const message = getErrorMessage(error);

  return (
    <main className="grid min-h-dvh place-items-center bg-[radial-gradient(ellipse_at_top,#14583a,#052e16_55%,#032117)] px-5 py-12">
      <section aria-labelledby="console-title" className="w-full max-w-md rounded-2xl border border-emerald-200/25 bg-forest-950/75 p-6 text-white shadow-[0_20px_65px_rgba(0,18,10,.35)] sm:p-8">
        <LockKeyhole className="size-7 text-lime-accent" aria-hidden="true" />
        <h1 id="console-title" className="mt-4 font-display text-2xl font-extrabold text-white">TAPSA MUHAS Console</h1>
        <p className="mt-2 break-words text-sm leading-6 text-emerald-50/85">Sign in with {consoleEmail} to continue.</p>
        {message && <p role="alert" className="mt-4 rounded-lg border border-amber-700/20 bg-amber-50 p-3 text-sm text-amber-950">{message}</p>}
        {setupIssues.length === 0 ? (
          <form action={`${consolePath}/auth/google`} method="post" className="mt-6">
            <button className="min-h-11 w-full rounded-lg bg-lime-accent px-4 text-sm font-bold text-forest-950 hover:bg-lime-300 focus-visible:outline-white">Sign in with Google</button>
          </form>
        ) : (
          <div className="mt-5 rounded-xl border border-emerald-100/25 bg-white/5 p-4 text-sm text-emerald-50">
            <p role="status" className="font-semibold">Google sign-in needs server configuration.</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 leading-6">
              {setupIssues.map((issue) => <li key={issue}>{issue}</li>)}
            </ul>
            <p className="mt-3 text-xs leading-5 text-emerald-100/85">Update the Production environment variables in your hosting dashboard and redeploy.</p>
          </div>
        )}
        <Link href="/" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-emerald-800 hover:underline">Back to the website</Link>
      </section>
    </main>
  );
}