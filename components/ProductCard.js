'use client';
import Link from 'next/link';
import { useApp } from './Providers';
export const money = (n) => `$${Number(n).toFixed(2)}`;

export function ProductCard({ p }) {
  const { addToCart } = useApp();
  return (
    <div>
      <Link href={`/products/${p._id}`}><img src={p.image} alt={p.name} className="aspect-square w-full rounded bg-slate-100 object-cover" /></Link>
      <p className="mt-3 text-xs text-slate-500">{p.category}</p>
      <Link href={`/products/${p._id}`} className="block font-semibold hover:text-brand">{p.name}</Link>
      <p className="my-1 font-bold text-brand">{money(p.price)}</p>
      <button className="btn w-full" disabled={p.stock < 1} onClick={() => addToCart(p._id)}>{p.stock < 1 ? 'Sold out' : 'Add to cart'}</button>
    </div>
  );
}
// Grid with loading + empty states (items === null means loading)
export function Grid({ items }) {
  if (!items) return <p className="py-10 text-center text-slate-500">Loading products…</p>;
  if (!items.length) return <p className="py-10 text-center text-slate-500">No products found. Try a different search.</p>;
  return <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{items.map((p) => <ProductCard key={p._id} p={p} />)}</div>;
}
