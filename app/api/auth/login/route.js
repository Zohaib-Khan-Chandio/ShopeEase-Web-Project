import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { handler, json, setToken } from '@/lib/api';
import { User } from '@/lib/models';
const schema = z.object({ email: z.string().email('Invalid email'), password: z.string().min(1, 'Password required') });
export const POST = handler(async (req) => {
  const b = schema.parse(await req.json());
  const u = await User.findOne({ email: b.email.toLowerCase() });
  if (!u || !(await bcrypt.compare(b.password, u.password))) return json({ error: 'Wrong email or password' }, 401);
  return setToken(json({ user: { _id: u._id, name: u.name, email: u.email, role: u.role } }), u._id);
});
