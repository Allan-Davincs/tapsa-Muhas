import { NextResponse, type NextRequest } from 'next/server';
import { consoleLoginPath } from '../../../../src/lib/adminAuth';
import { clearConsoleCookies, consoleOrigin, consoleRequestClient, noStoreConsole } from '../../../../src/lib/adminAuthResponse';

import { portalOperator } from '../../../../src/lib/portal/console';
import { auditAuth } from '../../../../src/lib/portal/server';

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== consoleOrigin(request)) {
    return noStoreConsole(new NextResponse('Forbidden', { status: 403 }));
  }

  const response = noStoreConsole(NextResponse.redirect(new URL(consoleLoginPath, consoleOrigin(request)), 303));
  try {
    const actor = await portalOperator();
    if (actor) await auditAuth(actor.userId, 'auth.sign_out');
    await consoleRequestClient(request, response)?.auth.signOut({ scope: 'local' });
  } catch {
    // Clear the local browser session even if Supabase is temporarily unavailable.
  } finally {
    clearConsoleCookies(request, response);
  }
  return response;
}