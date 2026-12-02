// Server helpers: auth cookie, current user, and a route wrapper with error handling
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { connect } from './db';
import { User } from './models';

export const json = (data, status = 200) => NextResponse.json(data, { status });

export function setToken(res, id) {
  const token = jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.cookies.set('token', token, { httpOnly: true, sameSite: 'lax', path: '/', maxAge: 604800, secure: process.env.NODE_ENV === 'production' });
  return res;
}

export async function getUser() {
  const t = (await cookies()).get('token')?.value;
  if (!t) return null;
  try {
    const { id } = jwt.verify(t, process.env.JWT_SECRET);
    await connect();
    return await User.findById(id).select('-password');
  } catch { return null; }
}

// handler(fn, { auth, admin }) -> connects DB, checks auth/role, maps errors to status codes
export const handler = (fn, { auth, admin } = {}) => async (req, ctx) => {
  try {
    let user = null;
    if (auth || admin) {
      user = await getUser();
      if (!user) return json({ error: 'Please log in' }, 401);
      if (admin && user.role !== 'admin') return json({ error: 'Admin only' }, 403);
    }
    await connect();
    return await fn(req, ctx, user);
  } catch (e) {
    if (e.name === 'ZodError' || Array.isArray(e.issues)) return json({ error: e.issues?.[0]?.message || 'Invalid input' }, 400);
    if (e.code === 11000) return json({ error: 'Already exists' }, 409);
    if (e.name === 'CastError') return json({ error: 'Invalid id' }, 400);
    console.error('API error:', e.name, '-', e.message);
    return json({ error: process.env.NODE_ENV === 'production' ? 'Server error' : e.message }, 500);
  }
};
