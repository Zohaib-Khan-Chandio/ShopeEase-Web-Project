// Cached Mongoose connection (prevents new connections on every serverless call)
import dns from 'node:dns';
import mongoose from 'mongoose';

// Local dev only: some networks refuse Atlas SRV lookups, so use public DNS
if (process.env.NODE_ENV !== 'production') dns.setServers(['8.8.8.8', '1.1.1.1']);

let cached = global._mongoose || (global._mongoose = { conn: null, promise: null });
export async function connect() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not set');
  if (cached.conn) return cached.conn;
  cached.promise ||= mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false });
  try { cached.conn = await cached.promise; } catch (e) { cached.promise = null; throw e; }
  return cached.conn;
}