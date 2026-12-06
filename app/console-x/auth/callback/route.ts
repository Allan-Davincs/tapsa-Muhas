import { NextResponse, type NextRequest } from 'next/server';
import {
  consoleCookieOptions, consoleGrantCookie, consoleLoginPath, consolePath, consoleSessionAge,
  createConsoleGrant, getConsoleIdentity, isConsoleEmail,
} from '../../../../src/lib/adminAuth';
import { clearConsoleCookies, consoleOrigin, consoleRequestClient, noStoreConsole } from '../../../../src/lib/adminAuthResponse';

import { auditAuth } from '../../../../src/lib/portal/server';

async function verifyGoogleAccount(token: string) {
  const result = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
  });
  if (!result.ok) return null;
  const { email, email_verified, sub } = await result.json();
  return email_verified === true && isConsoleEmail(email) && typeof sub === 'string' ? sub : null;
}

export async function GET(request: NextRequest) {
  const origin = consoleOrigin(request);
  const response = noStoreConsole(NextResponse.redirect(new URL(`${consoleLoginPath}?error=sign-in`, origin), 303));
  const code = request.nextUrl.searchParams.get('code');
  const client = consoleRequestClient(request, response);
  if (!client || !code) return response;

  try {
    const { data, error } = await client.auth.exchangeCodeForSession(code);
    if (error || !data.session) return response;

    const token = data.session.provider_token;
    const googleId = token ? await verifyGoogleAccount(token) : null;
    const linkedGoogleAccount = googleId && data.user?.identities?.some(
      ({ provider, identity_data }) => provider === 'google' && identity_data?.sub === googleId,
    );
    const identity = linkedGoogleAccount ? await getConsoleIdentity(client) : null;
    if (identity) {
      // Keep only the Supabase session tokens in browser cookies after verifying Google.
      const { access_token, refresh_token } = data.session;
      const { error: sessionError } = await client.auth.setSession({ access_token, refresh_token });
      if (!sessionError) {
        await auditAuth(identity.userId, 'auth.sign_in');
        response.cookies.set(consoleGrantCookie, await createConsoleGrant(identity), {
          ...consoleCookieOptions,
          maxAge: consoleSessionAge,
        });
        response.headers.set('Location', new URL(consolePath, origin).href);
        return response;
      }
    } else {
      response.headers.set('Location', new URL(`${consoleLoginPath}?error=account`, origin).href);
    }
  } catch {
    // Any provider, session verification, or network error leaves access closed.
  }

  try {
    await client.auth.signOut({ scope: 'local' });
  } catch {
    // Clear the local browser session even if Supabase is temporarily unavailable.
  } finally {
    clearConsoleCookies(request, response);
  }
  return response;
}