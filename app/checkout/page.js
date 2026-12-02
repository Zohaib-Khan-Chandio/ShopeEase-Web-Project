'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api, useApp } from '@/components/Providers';
export default function Checkout() {
  const router = useRouter();
  const { refreshCart, toast } = useApp();
  const [f, setF] = useState({ name: '', phone: '', address: '', city: '' });
  const [errs, setErrs] = useState({});
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 2) er.name = 'Enter your name';
    if (!/^[0-9+\-\s]{7,}$/.test(f.phone)) er.phone = 'Enter a valid phone number';
    if (f.address.trim().length < 5) er.address = 'Enter your full address';
    if (!f.city.trim()) er.city = 'Enter your city';
    setErrs(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try { await api('/api/orders', { method: 'POST', body: f }); await refreshCart(); router.push('/success'); }
    catch (x) { toast(x.message, 'err'); setBusy(false); }
  };
  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3">
      <h1 className="text-2xl font-bold">Shipping details</h1>
      {[['name', 'Full name'], ['phone', 'Phone'], ['address', 'Address'], ['city', 'City']].map(([k, label]) => (
        <div key={k}>
          <input className="input" placeholder={label} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
          {errs[k] && <p className="mt-1 text-xs text-red-600">{errs[k]}</p>}
        </div>
      ))}
      <p className="text-sm text-slate-500">Payment: cash on delivery</p>
      <button className="btn w-full" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
    </form>
  );
}
