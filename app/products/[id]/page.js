'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { api, useApp } from '@/components/Providers';
import { money } from '@/components/ProductCard';
export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useApp();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);
  useEffect(() => { api(`/api/products/${id}`).then(setP).catch((e) => setError(e.message)); }, [id]);
  if (error) return <p className="text-red-600">{error}</p>;
  if (!p) return <p className="text-slate-500">Loading…</p>;
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <img src={p.image} alt={p.name} className="w-full rounded-xl object-cover" />
      <div className="space-y-4">
        <p className="text-sm text-slate-500">{p.category}</p>
        <h1 className="text-3xl font-bold">{p.name}</h1>
        <p className="text-2xl font-semibold">{money(p.price)}</p>
        <p className="text-slate-600">{p.description}</p>
        <p className="text-sm">{p.stock > 0 ? `${p.stock} in stock` : 'Out of stock'}</p>
        <div className="flex gap-2">
          <input type="number" min="1" max={p.stock} value={qty} onChange={(e) => setQty(Math.max(1, +e.target.value || 1))} className="input w-24" />
          <button className="btn" disabled={p.stock < 1} onClick={() => addToCart(p._id, qty)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
