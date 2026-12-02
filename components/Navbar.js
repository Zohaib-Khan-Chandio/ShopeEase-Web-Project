'use client';
import Link from 'next/link';
import { useApp } from './Providers';
export default function Navbar() {
  const { user, count, logout } = useApp();
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="bg-ink px-4 py-2 text-center text-xs text-white">Free delivery on orders over $60 · Cash on delivery</div>
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 text-sm">
        <Link href="/" className="mr-auto text-2xl font-bold">ShopEase</Link>
        <Link href="/" className="hover:text-brand">Home</Link>
        <Link href="/products" className="hover:text-brand">Shop</Link>
        {user && <Link href="/orders" className="hover:text-brand">My orders</Link>}
        {user?.role === 'admin' && <Link href="/admin" className="hover:text-brand">Admin</Link>}
        <Link href="/cart" className="flex items-center gap-2 hover:text-brand" aria-label="Cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 7h14l-1.5 11h-11z" /><path d="M9 7a3 3 0 0 1 6 0" /></svg>
          <span className="rounded-full bg-brand px-2 py-0.5 text-xs text-white">{count}</span>
        </Link>
        {user === undefined ? null : user ? (
          <button onClick={logout} className="btn-ghost">Log out ({user.name.split(' ')[0]})</button>
        ) : (
          <><Link href="/login" className="btn-ghost">Log in</Link><Link href="/register" className="btn">Sign up</Link></>
        )}
      </nav>
    </header>
  );
}
