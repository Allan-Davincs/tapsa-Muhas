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

export function AdminLoginPage({ enabled, error }: { enabled: boolean; error?: string }) {
  const message = getErrorMessage(error);

  return (
    <main className="grid min-h-dvh place-items-center bg-mint/45 px-5 py-12">
      <section aria-labelledby="console-title" className="w-full max-w-md rounded-2xl border border-outline bg-white p-6 shadow-sm sm:p-8">
        <LockKeyhole className="size-7 text-emerald-800" aria-hidden="true" />
        <h1 id="console-title" className="mt-4 font-display text-2xl font-extrabold text-forest-950">TAPSA MUHAS Console</h1>
        <p className="mt-2 break-words text-sm leading-6 text-body-grey">Sign in with {consoleEmail} to continue.</p>
        {message && <p role="alert" className="mt-4 rounded-lg border border-amber-700/20 bg-amber-50 p-3 text-sm text-amber-950">{message}</p>}
        {enabled ? (
          <form action={`${consolePath}/auth/google`} method="post" className="mt-6">
            <button className="min-h-11 w-full rounded-lg bg-forest-950 px-4 text-sm font-bold text-white hover:bg-forest-900">Sign in with Google</button>
          </form>
        ) : <p role="status" className="mt-5 text-sm text-body-grey">Console sign-in is waiting for server configuration.</p>}
        <Link href="/" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-emerald-800 hover:underline">Back to the website</Link>
      </section>
    </main>
  );
}