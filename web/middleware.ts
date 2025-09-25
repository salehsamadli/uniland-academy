import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const BYPASS = process.env.NEXT_PUBLIC_BYPASS_MIDDLEWARE === 'true';
const PROTECTED = ['/admin', '/teacher'];

export function middleware(req: NextRequest) {
  if (BYPASS) return NextResponse.next();

  const { pathname } = req.nextUrl;
  const needsAuth = PROTECTED.some(p => pathname === p || pathname.startsWith(p + '/'));

  if (!needsAuth) return NextResponse.next();

  const token = req.cookies.get('access_token')?.value;
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('next', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*', '/teacher/:path*'],
};