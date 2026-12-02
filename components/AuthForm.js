'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api, useApp } from './Providers';
export default function AuthForm({ mode }) {
  const reg = mode === 'register';
  const router = useRouter();
  const { setUser, refreshCart, toast } = useApp();
  const [f, setF] = useState({ name: '', email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (reg && f.name.trim().length < 2) return toast('Enter your name', 'err');
    if (!/^\S+@\S+\.\S+$/.test(f.email)) return toast('Enter a valid email', 'err');
    if (f.password.length < 6) return toast('Password needs 6+ characters', 'err');
    setBusy(true);
    try {
      const d = await api(`/api/auth/${mode}`, { method: 'POST', body: f });
      setUser(d.user); refreshCart(); toast(`Welcome, ${d.user.name}`); router.push('/'); router.refresh();
    } catch (x) { toast(x.message, 'err'); setBusy(false); }
  };
  return (
    <form onSubmit={submit} className="mx-auto max-w-sm space-y-3">
      <h1 className="text-2xl font-bold">{reg ? 'Create account' : 'Log in'}</h1>
      {reg && <input className="input" placeholder="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />}
      <input className="input" placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <input className="input" type="password" placeholder="Password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
      <button className="btn w-full" disabled={busy}>{busy ? 'Please wait…' : reg ? 'Sign up' : 'Log in'}</button>
      <p className="text-sm">{reg ? 'Have an account?' : 'New here?'} <Link className="text-brand underline" href={reg ? '/login' : '/register'}>{reg ? 'Log in' : 'Create an account'}</Link></p>
    </form>
  );
}
