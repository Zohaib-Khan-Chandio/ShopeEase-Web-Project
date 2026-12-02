'use client';
// Admin dashboard: manage products + orders (API enforces admin role)
import { useCallback, useEffect, useState } from 'react';
import { api, useApp } from '@/components/Providers';
import { money } from '@/components/ProductCard';
const empty = { name: '', description: '', price: '', category: '', image: '', stock: '' };
export default function Admin() {
  const { user, toast } = useApp();
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [f, setF] = useState(empty);
  const [editId, setEditId] = useState(null);
  const load = useCallback(() => {
    api('/api/products?limit=50').then((d) => setProducts(d.products)).catch((e) => toast(e.message, 'err'));
    api('/api/orders').then(setOrders).catch((e) => toast(e.message, 'err'));
  }, [toast]);
  useEffect(() => { if (user?.role === 'admin') load(); }, [user, load]);
  if (user === undefined) return <p>Loading…</p>;
  if (user?.role !== 'admin') return <p className="text-red-600">Admins only.</p>;

  const save = async (e) => {
    e.preventDefault();
    try {
      await api(editId ? `/api/products/${editId}` : '/api/products', { method: editId ? 'PUT' : 'POST', body: f });
      toast(editId ? 'Product updated' : 'Product added'); setF(empty); setEditId(null); load();
    } catch (x) { toast(x.message, 'err'); }
  };
  const del = async (id) => { if (confirm('Delete this product?')) { await api(`/api/products/${id}`, { method: 'DELETE' }).catch((x) => toast(x.message, 'err')); load(); } };
  const setStatus = async (id, status) => { try { await api(`/api/orders/${id}`, { method: 'PUT', body: { status } }); toast('Status updated'); load(); } catch (x) { toast(x.message, 'err'); } };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">{['products', 'orders'].map((t) => <button key={t} onClick={() => setTab(t)} className={tab === t ? 'btn' : 'btn-ghost'}>{t}</button>)}</div>
      {tab === 'products' ? (
        <>
          <form onSubmit={save} className="grid gap-2 rounded-xl border bg-white p-4 md:grid-cols-3">
            {Object.keys(empty).map((k) => <input key={k} className="input" placeholder={k} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />)}
            <button className="btn">{editId ? 'Save changes' : 'Add product'}</button>
            {editId && <button type="button" className="btn-ghost" onClick={() => { setF(empty); setEditId(null); }}>Cancel</button>}
          </form>
          <div className="overflow-x-auto rounded-xl border bg-white">
            <table className="w-full text-left text-sm"><tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-b last:border-0">
                  <td className="p-2 font-medium">{p.name}</td><td>{p.category}</td><td>{money(p.price)}</td><td>Stock {p.stock}</td>
                  <td className="space-x-2 p-2 text-right">
                    <button className="btn-ghost" onClick={() => { setEditId(p._id); setF({ name: p.name, description: p.description, price: p.price, category: p.category, image: p.image, stock: p.stock }); window.scrollTo(0, 0); }}>Edit</button>
                    <button className="btn-ghost" onClick={() => del(p._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody></table>
          </div>
        </>
      ) : (
        <div className="space-y-2">
          {!orders.length && <p>No orders yet.</p>}
          {orders.map((o) => (
            <div key={o._id} className="flex flex-wrap items-center gap-3 rounded-xl border bg-white p-3 text-sm">
              <div className="mr-auto">
                <p className="font-semibold">{o.user?.name} · {money(o.totalPrice)}</p>
                <p className="text-slate-500">{o.shippingAddress.name}, {o.shippingAddress.phone}, {o.shippingAddress.address}, {o.shippingAddress.city}</p>
                <p>{o.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}</p>
              </div>
              <select className="input w-36" value={o.status} onChange={(e) => setStatus(o._id, e.target.value)}>
                {['pending', 'shipped', 'delivered', 'cancelled'].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
