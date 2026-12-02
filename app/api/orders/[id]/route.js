import { z } from 'zod';
import { handler, json } from '@/lib/api';
import { Order } from '@/lib/models';
const schema = z.object({ status: z.enum(['pending', 'shipped', 'delivered', 'cancelled']) });
export const PUT = handler(async (req, { params }) => {
  const { id } = await params;
  const o = await Order.findByIdAndUpdate(id, schema.parse(await req.json()), { new: true });
  return o ? json(o) : json({ error: 'Order not found' }, 404);
}, { admin: true });
