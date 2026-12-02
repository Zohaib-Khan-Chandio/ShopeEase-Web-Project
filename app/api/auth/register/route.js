import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { handler, json, setToken } from '@/lib/api';
import { User } from '@/lib/models';
const schema = z.object({ name: z.string().min(2, 'Name is too short'), email: z.string().email('Invalid email'), password: z.string().min(6, 'Password needs 6+ characters') });
export const POST = handler(async (req) => {
  const b = schema.parse(await req.json());
  const u = await User.create({ ...b, password: await bcrypt.hash(b.password, 10) });
  return setToken(json({ user: { _id: u._id, name: u.name, email: u.email, role: u.role } }, 201), u._id);
});
