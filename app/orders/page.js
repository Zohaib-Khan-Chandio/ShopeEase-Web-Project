'use client';
import { useEffect, useState } from 'react';
import { api } from '@/components/Providers';
import { money } from '@/components/ProductCard';
export default function Orders() {
  const [orders, setOrders] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api('/api/orders').then(setOrders).catch((e) => { setError(e.message); setOrders([]); }); }, []);
  if (!orders) return <p className="text-slate-500">Loading orders…</p>;
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">My orders</h1>
      {error && <p className="text-red-600">{error}</p>}
      {!orders.length && !error && <p>No orders yet.</p>}
      {orders.map((o) => (
        <div key={o._id} className="rounded-xl border bg-white p-4 text-sm">
          <div className="flex justify-between"><span>{new Date(o.createdAt).toLocaleDateString()}</span><span className="font-semibold capitalize">{o.status}</span></div>
          <ul className="my-2">{o.items.map((i, n) => <li key={n}>{i.quantity} × {i.name} ({money(i.price)})</li>)}</ul>
          <p className="font-bold">Total {money(o.totalPrice)} · {o.paymentMethod}</p>
        </div>
      ))}
    </div>
  );
}
