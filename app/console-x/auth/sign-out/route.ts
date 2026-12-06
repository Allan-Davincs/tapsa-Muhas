import { NextResponse, type NextRequest } from 'next/server';
import { consoleLoginPath } from '../../../../src/lib/adminAuth';
import { clearConsoleCookies, consoleOrigin, consoleRequestClient, noStoreConsole } from '../../../../src/lib/adminAuthResponse';

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== consoleOrigin(request)) {
    return noStoreConsole(new NextResponse('Forbidden', { status: 403 }));
  }

  const response = noStoreConsole(NextResponse.redirect(new URL(consoleLoginPath, consoleOrigin(request)), 303));
  try {
    await consoleRequestClient(request, response)?.auth.signOut({ scope: 'local' });
  } catch {
    // Clear the local browser session even if Supabase is temporarily unavailable.
  } finally {
    clearConsoleCookies(request, response);
  }
  return response;
}