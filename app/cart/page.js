'use client';
import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { api, useApp } from '@/components/Providers';
import { money } from '@/components/ProductCard';
export default function Cart() {
  const { refreshCart, toast } = useApp();
  const [items, setItems] = useState(null);
  const run = useCallback(async (url, opts) => {
    try { const d = await api(url, opts); setItems(d.items); refreshCart(); } catch (e) { toast(e.message, 'err'); setItems((i) => i || []); }
  }, [refreshCart, toast]);
  useEffect(() => { run('/api/cart'); }, [run]);
  if (!items) return <p className="text-slate-500">Loading cart…</p>;
  if (!items.length) return <p>Your cart is empty. <Link href="/products" className="text-brand underline">Find something to buy</Link></p>;
  const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Your cart</h1>
      {items.map(({ product: p, quantity }) => (
        <div key={p._id} className="flex items-center gap-3 rounded-xl border bg-white p-3">
          <img src={p.image} alt="" className="h-16 w-16 rounded object-cover" />
          <div className="mr-auto"><p className="font-semibold">{p.name}</p><p className="text-sm text-slate-500">{money(p.price)}</p></div>
          <input type="number" min="1" max={p.stock} value={quantity} className="input w-20"
            onChange={(e) => +e.target.value >= 1 && run('/api/cart', { method: 'PUT', body: { productId: p._id, quantity: +e.target.value } })} />
          <span className="w-20 text-right font-semibold">{money(p.price * quantity)}</span>
          <button className="btn-ghost" onClick={() => run(`/api/cart?productId=${p._id}`, { method: 'DELETE' })}>Remove</button>
        </div>
      ))}
      <div className="flex items-center justify-between pt-3">
        <button className="btn-ghost" onClick={() => run('/api/cart', { method: 'DELETE' })}>Clear cart</button>
        <div className="flex items-center gap-4"><span className="text-xl font-bold">Total {money(total)}</span><Link href="/checkout" className="btn">Checkout</Link></div>
      </div>
    </div>
  );
}
