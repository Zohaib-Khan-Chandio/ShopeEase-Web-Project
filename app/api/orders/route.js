import { z } from 'zod';
import { handler, json } from '@/lib/api';
import { Cart, Order, Product } from '@/lib/models';
export const dynamic = 'force-dynamic';
const schema = z.object({
  name: z.string().min(2, 'Name required'), phone: z.string().min(7, 'Valid phone required'),
  address: z.string().min(5, 'Address required'), city: z.string().min(2, 'City required'),
});
export const GET = handler(async (_r, _c, u) => {
  const q = u.role === 'admin' ? {} : { user: u._id };
  return json(await Order.find(q).populate('user', 'name email').sort('-createdAt'));
}, { auth: true });

// Create order from cart -> reduce stock -> clear cart
export const POST = handler(async (req, _c, u) => {
  const shippingAddress = schema.parse(await req.json());
  const cart = await Cart.findOne({ user: u._id }).populate('items.product');
  const lines = (cart?.items || []).filter((i) => i.product);
  if (!lines.length) return json({ error: 'Your cart is empty' }, 400);
  const done = [];
  for (const i of lines) {
    // atomic: only decrements when enough stock remains
    const ok = await Product.findOneAndUpdate({ _id: i.product._id, stock: { $gte: i.quantity } }, { $inc: { stock: -i.quantity } });
    if (!ok) {
      for (const d of done) await Product.updateOne({ _id: d.product._id }, { $inc: { stock: d.quantity } }); // roll back
      return json({ error: `${i.product.name} is out of stock` }, 400);
    }
    done.push(i);
  }
  const items = lines.map((i) => ({ product: i.product._id, name: i.product.name, price: i.product.price, quantity: i.quantity }));
  const order = await Order.create({ user: u._id, items, shippingAddress, paymentMethod: 'COD', totalPrice: items.reduce((s, i) => s + i.price * i.quantity, 0) });
  await Cart.updateOne({ user: u._id }, { $set: { items: [] } });
  return json(order, 201);
}, { auth: true });
