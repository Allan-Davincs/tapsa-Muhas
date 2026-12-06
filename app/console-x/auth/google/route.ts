import { NextResponse, type NextRequest } from 'next/server';
import { consoleLoginPath, consolePath } from '../../../../src/lib/adminAuth';
import { consoleOrigin, consoleRequestClient, noStoreConsole } from '../../../../src/lib/adminAuthResponse';

export function GET(request: NextRequest) {
  return noStoreConsole(NextResponse.redirect(new URL(consoleLoginPath, consoleOrigin(request)), 303));
}

export async function POST(request: NextRequest) {
  const origin = consoleOrigin(request);
  if (request.headers.get('origin') !== origin) {
    return noStoreConsole(new NextResponse('Forbidden', { status: 403 }));
  }

  const response = noStoreConsole(NextResponse.redirect(new URL(`${consoleLoginPath}?error=unavailable`, origin), 303));
  const client = consoleRequestClient(request, response);
  if (!client) return response;

  const { data, error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: new URL(`${consolePath}/auth/callback`, origin).href,
      scopes: 'openid email profile',
      queryParams: { prompt: 'select_account' },
      skipBrowserRedirect: true,
    },
  });

  if (!error && data.url) response.headers.set('Location', data.url);
  return response;
}