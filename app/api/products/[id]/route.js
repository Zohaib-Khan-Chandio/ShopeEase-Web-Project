import { handler, json } from '@/lib/api';
import { Product } from '@/lib/models';
import { productSchema } from '@/lib/schemas';
export const dynamic = 'force-dynamic';
export const GET = handler(async (_r, { params }) => {
  const { id } = await params;
  const p = await Product.findById(id);
  return p ? json(p) : json({ error: 'Product not found' }, 404);
});
export const PUT = handler(async (req, { params }) => {
  const { id } = await params;
  const p = await Product.findByIdAndUpdate(id, productSchema.parse(await req.json()), { new: true });
  return p ? json(p) : json({ error: 'Product not found' }, 404);
}, { admin: true });
export const DELETE = handler(async (_r, { params }) => {
  const { id } = await params;
  const p = await Product.findByIdAndDelete(id);
  return p ? json({ ok: true }) : json({ error: 'Product not found' }, 404);
}, { admin: true });
