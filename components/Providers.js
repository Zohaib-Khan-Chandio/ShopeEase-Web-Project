'use client';
// Global state: current user, cart count, toasts. Also exports the fetch helper `api`.
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export async function api(url, { body, ...opts } = {}) {
  const r = await fetch(url, { ...opts, headers: { 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Request failed');
  return d;
}
const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export default function Providers({ children }) {
  const router = useRouter();
  const [user, setUser] = useState(undefined); // undefined = still loading
  const [count, setCount] = useState(0);
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((msg, type = 'ok') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);
  const refreshCart = useCallback(async () => {
    try { const d = await api('/api/cart'); setCount(d.items.reduce((s, i) => s + i.quantity, 0)); } catch { setCount(0); }
  }, []);
  useEffect(() => {
    api('/api/auth/me').then((d) => { setUser(d.user); if (d.user) refreshCart(); }).catch(() => setUser(null));
  }, [refreshCart]);

  const addToCart = async (productId, quantity = 1) => {
    if (!user) { router.push('/login'); return; }
    try { await api('/api/cart', { method: 'POST', body: { productId, quantity } }); await refreshCart(); toast('Added to cart'); }
    catch (e) { toast(e.message, 'err'); }
  };
  const logout = async () => { await api('/api/auth/logout', { method: 'POST' }); setUser(null); setCount(0); router.push('/'); router.refresh(); };

  return (
    <Ctx.Provider value={{ user, setUser, count, refreshCart, toast, addToCart, logout }}>
      {children}
      <div className="fixed bottom-4 right-4 z-50 space-y-2">
        {toasts.map((t) => (
          <div key={t.id} className={`rounded-lg px-4 py-2 text-sm text-white shadow-lg ${t.type === 'err' ? 'bg-red-600' : 'bg-ink'}`}>{t.msg}</div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
