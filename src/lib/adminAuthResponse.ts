import { NextResponse, type NextRequest } from 'next/server';
import { consoleCookieOptions, createConsoleClient, isConsoleCookie } from './adminAuth';

export function consoleOrigin(request: NextRequest) {
  const configuredOrigin = process.env.TAPSA_ADMIN_ORIGIN?.trim();
  if (configuredOrigin && URL.canParse(configuredOrigin)) {
    const url = new URL(configuredOrigin);
    if (['http:', 'https:'].includes(url.protocol)) return url.origin;
  }
  return request.nextUrl.origin;
}

export function noStoreConsole(response: NextResponse, referrerPolicy: 'no-referrer' | 'same-origin' = 'no-referrer') {
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  response.headers.set('Referrer-Policy', referrerPolicy);
  return response;
}

export function consoleRequestClient(request: NextRequest, response: NextResponse) {
  return createConsoleClient({
    getAll: () => request.cookies.getAll(),
    setAll(cookies) {
      for (const { name, value, options } of cookies) {
        request.cookies.set(name, value);
        response.cookies.set(name, value, options);
      }
    },
  });
}

export function clearConsoleCookies(request: NextRequest, response: NextResponse) {
  for (const { name } of request.cookies.getAll()) {
    if (isConsoleCookie(name)) response.cookies.set(name, '', { ...consoleCookieOptions, maxAge: 0 });
  }
}