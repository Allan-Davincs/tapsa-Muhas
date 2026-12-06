import { NextRequest, NextResponse } from 'next/server';

/**
 * Fail closed until Supabase session verification and server-side role checks exist.
 * Environment keys alone are never treated as an authenticated admin session.
 */
export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === '/admin/setup' || pathname.startsWith('/admin/setup/')) return NextResponse.next();

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    const setupUrl = request.nextUrl.clone();
    setupUrl.pathname = '/admin/setup';
    setupUrl.search = '';
    return NextResponse.redirect(setupUrl);
  }

  if (pathname === '/api/admin' || pathname.startsWith('/api/admin/')) {
    return NextResponse.json({ error: 'Admin backend is locked until server authentication and role checks are configured.' }, { status: 503 });
  }

  return NextResponse.next();
}

export const config = { matcher: ['/admin/:path*', '/api/admin/:path*'] };
