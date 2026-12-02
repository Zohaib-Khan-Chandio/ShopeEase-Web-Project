import { productSchema } from '@/lib/schemas';
import { handler, json } from '@/lib/api';
import { Product } from '@/lib/models';
export const dynamic = 'force-dynamic';
// GET /api/products?q=&category=&page=&limit=
export const GET = handler(async (req) => {
  const sp = req.nextUrl.searchParams;
  const page = Math.max(1, +sp.get('page') || 1), limit = Math.min(50, +sp.get('limit') || 8);
  const filter = {};
  if (sp.get('q')) filter.name = { $regex: sp.get('q').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (sp.get('category')) filter.category = sp.get('category');
  const [products, total, categories] = await Promise.all([
    Product.find(filter).sort('-createdAt').skip((page - 1) * limit).limit(limit),
    Product.countDocuments(filter), Product.distinct('category'),
  ]);
  return json({ products, total, pages: Math.ceil(total / limit), categories });
});
export const POST = handler(async (req) => json(await Product.create(productSchema.parse(await req.json())), 201), { admin: true });
