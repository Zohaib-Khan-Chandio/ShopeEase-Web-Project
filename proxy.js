// Auth gate: redirects to /login when the auth cookie is missing. Roles are enforced in the API.
import { NextResponse } from 'next/server';
export function proxy(req) {
  if (!req.cookies.get('token')) return NextResponse.redirect(new URL('/login', req.url));
}
export const config = { matcher: ['/cart', '/checkout', '/success', '/orders', '/admin'] };
