'use client';
// Home: departments sidebar, search, hero banner, features, featured products
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { api } from '@/components/Providers';
import { Grid } from '@/components/ProductCard';
export default function Home() {
  const router = useRouter();
  const [data, setData] = useState(null);
  const [q, setQ] = useState('');
  useEffect(() => { api('/api/products?limit=8').then(setData).catch(() => setData({ products: [], categories: [] })); }, []);
  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-6 md:flex-row">
        <aside className="md:w-64 md:flex-none">
          <div className="bg-brand px-5 py-4 font-semibold text-white">All departments</div>
          <div className="flex flex-col border border-t-0 border-slate-200 px-5 py-2 text-sm">
            {(data?.categories || []).map((c) => (
              <Link key={c} href={`/products?category=${encodeURIComponent(c)}`} className="border-b border-slate-100 py-3 last:border-0 hover:text-brand">{c}</Link>
            ))}
          </div>
        </aside>
        <div className="flex-1 space-y-5">
          <form className="flex overflow-hidden rounded border border-slate-200" onSubmit={(e) => { e.preventDefault(); router.push(`/products?q=${encodeURIComponent(q)}`); }}>
            <input aria-label="Search products" className="h-12 flex-1 px-4 text-sm outline-none" placeholder="What are you looking for?" value={q} onChange={(e) => setQ(e.target.value)} />
            <button className="bg-brand px-7 text-xs font-semibold tracking-wider text-white hover:bg-brand-dark">SEARCH</button>
          </form>
          <section className="flex min-h-[320px] flex-col justify-center gap-3 rounded bg-gradient-to-br from-[#25421a] via-brand to-[#8aa95a] p-8 text-white md:p-12">
            <span className="text-xs tracking-widest">FREE DELIVERY OVER $60</span>
            <h1 className="max-w-md text-4xl font-bold leading-tight md:text-5xl">Everyday essentials, picked for you</h1>
            <p className="max-w-sm text-sm opacity-90">Electronics, fashion, home and sports delivered to your door. Pay in cash when it arrives.</p>
            <Link href="/products" className="mt-2 self-start bg-white px-7 py-3 text-xs font-semibold tracking-wider text-[#25421a]">SHOP NOW</Link>
          </section>
        </div>
      </div>
      <section className="grid gap-5 bg-slate-100 p-6 text-sm sm:grid-cols-2 md:grid-cols-4">
        {[['Free delivery', 'On every order over $60'], ['Quality picks', 'Checked before we ship'], ['Easy returns', 'Not happy? We refund it'], ['Support 24/7', 'Talk to a real person']].map(([t, s]) => (
          <div key={t}><b>{t}</b><p className="text-xs text-slate-500">{s}</p></div>
        ))}
      </section>
      <section>
        <h2 className="title">Featured products</h2>
        <div className="mx-auto mb-7 mt-2 h-[3px] w-14 bg-brand" />
        <Grid items={data ? data.products : null} />
      </section>
    </div>
  );
}
