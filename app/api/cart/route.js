import { z } from 'zod';
import { handler, json } from '@/lib/api';
import { Cart, Product } from '@/lib/models';
export const dynamic = 'force-dynamic';
const schema = z.object({ productId: z.string().min(1), quantity: z.coerce.number().int().min(1).default(1) });
const view = async (userId) => {
  const c = await Cart.findOne({ user: userId }).populate('items.product');
  return { items: (c?.items || []).filter((i) => i.product) };
};
export const GET = handler(async (_r, _c, u) => json(await view(u._id)), { auth: true });
export const POST = handler(async (req, _c, u) => {
  const { productId, quantity } = schema.parse(await req.json());
  const p = await Product.findById(productId);
  if (!p) return json({ error: 'Product not found' }, 404);
  const cart = (await Cart.findOne({ user: u._id })) || new Cart({ user: u._id, items: [] });
  const it = cart.items.find((i) => String(i.product) === productId);
  const qty = (it?.quantity || 0) + quantity;
  if (qty > p.stock) return json({ error: `Only ${p.stock} in stock` }, 400);
  it ? (it.quantity = qty) : cart.items.push({ product: productId, quantity });
  await cart.save();
  return json(await view(u._id));
}, { auth: true });
export const PUT = handler(async (req, _c, u) => {
  const { productId, quantity } = schema.parse(await req.json());
  const p = await Product.findById(productId);
  if (!p || quantity > p.stock) return json({ error: 'Not enough stock' }, 400);
  await Cart.updateOne({ user: u._id, 'items.product': productId }, { $set: { 'items.$.quantity': quantity } });
  return json(await view(u._id));
}, { auth: true });
// DELETE /api/cart?productId=...  (omit productId to clear the whole cart)
export const DELETE = handler(async (req, _c, u) => {
  const id = req.nextUrl.searchParams.get('productId');
  await Cart.updateOne({ user: u._id }, id ? { $pull: { items: { product: id } } } : { $set: { items: [] } });
  return json(await view(u._id));
}, { auth: true });
