'use client';
import { useEffect, useState } from 'react';
import { api } from '@/components/Providers';
import { Grid } from '@/components/ProductCard';
export default function Products() {
  const [data, setData] = useState(null);
  const [input, setInput] = useState('');
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [page, setPage] = useState(1);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => { // read ?q= and ?category= from the URL once
    const sp = new URLSearchParams(window.location.search);
    setQ(sp.get('q') || ''); setInput(sp.get('q') || ''); setCategory(sp.get('category') || ''); setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    setData(null); setError('');
    api(`/api/products?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}&page=${page}`)
      .then(setData).catch((e) => { setError(e.message); setData({ products: [], pages: 1, categories: [] }); });
  }, [ready, q, category, page]);
  return (
    <div>
      <h1 className="title mb-6">Shop</h1>
      <form className="mb-6 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setPage(1); setQ(input); }}>
        <input className="input max-w-xs" placeholder="Search products" value={input} onChange={(e) => setInput(e.target.value)} />
        <select className="input max-w-[12rem]" value={category} onChange={(e) => { setPage(1); setCategory(e.target.value); }}>
          <option value="">All categories</option>
          {data?.categories.map((c) => <option key={c}>{c}</option>)}
        </select>
        <button className="btn">Search</button>
      </form>
      {error && <p className="mb-4 text-red-600">{error}</p>}
      <Grid items={data?.products || null} />
      {data && data.pages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-3">
          <button className="btn-ghost" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
          <span className="text-sm">Page {page} of {data.pages}</span>
          <button className="btn-ghost" disabled={page >= data.pages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      )}
    </div>
  );
}
