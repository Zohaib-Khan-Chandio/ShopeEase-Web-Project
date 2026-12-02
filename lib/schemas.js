import { z } from 'zod';
export const productSchema = z.object({
  name: z.string().min(2, 'Name required'), description: z.string().optional(),
  price: z.coerce.number().min(0, 'Invalid price'), category: z.string().min(1, 'Category required'),
  image: z.string().optional(), stock: z.coerce.number().int().min(0, 'Invalid stock'),
});
