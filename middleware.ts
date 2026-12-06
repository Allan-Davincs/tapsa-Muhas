import { NextResponse, type NextRequest } from 'next/server';
import { consoleGrantCookie, consoleLoginPath, consolePath, hasConsoleAccess } from './src/lib/adminAuth';
import { canonicalConsoleLoginOrigin, clearConsoleCookies, consoleOrigin, consoleRequestClient, noStoreConsole } from './src/lib/adminAuthResponse';

const publicPaths = new Set([
  `${consolePath}/auth/google`,
  `${consolePath}/auth/callback`,
  `${consolePath}/auth/sign-out`,
]);

export async function middleware(request: NextRequest) {
  // Console forms need the browser to send an Origin header on same-origin POSTs.
  if (request.nextUrl.pathname === consoleLoginPath) {
    const canonical = canonicalConsoleLoginOrigin(request);
    if (canonical) return noStoreConsole(NextResponse.redirect(new URL(consoleLoginPath, canonical), 303));
    return noStoreConsole(NextResponse.next(), 'same-origin');
  }
  if (publicPaths.has(request.nextUrl.pathname)) return noStoreConsole(NextResponse.next());

  const refresh = NextResponse.next();
  const grant = request.cookies.get(consoleGrantCookie)?.value;
  if (grant && await hasConsoleAccess(consoleRequestClient(request, refresh), grant)) {
    const response = NextResponse.next({ request: { headers: request.headers } });
    for (const cookie of refresh.cookies.getAll()) response.cookies.set(cookie);
    return noStoreConsole(response, 'same-origin');
  }

  const response = request.nextUrl.pathname.startsWith(consolePath + '/api/')
    ? NextResponse.json({ error: 'Sign in again to continue.' }, { status: 401 })
    : NextResponse.redirect(new URL(consoleLoginPath, consoleOrigin(request)), 303);
  if (grant) clearConsoleCookies(request, response);
  return noStoreConsole(response);
}

export const config = { matcher: ['/console-x/:path*'] };