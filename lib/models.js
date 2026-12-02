// All Mongoose models
import mongoose from 'mongoose';
const { Schema, model, models } = mongoose;
const ref = (r) => ({ type: Schema.Types.ObjectId, ref: r });
const created = { timestamps: { createdAt: true, updatedAt: false } };

export const User = models.User || model('User', new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
}, created));

export const Product = models.Product || model('Product', new Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, min: 0 },
  category: { type: String, required: true },
  image: { type: String, default: '' },
  stock: { type: Number, default: 0, min: 0 },
}, created));

export const Cart = models.Cart || model('Cart', new Schema({
  user: { ...ref('User'), unique: true },
  items: [{ product: ref('Product'), quantity: { type: Number, min: 1, default: 1 }, _id: false }],
}));

export const Order = models.Order || model('Order', new Schema({
  user: ref('User'),
  items: [{ product: ref('Product'), name: String, price: Number, quantity: Number, _id: false }],
  shippingAddress: { name: String, phone: String, address: String, city: String },
  totalPrice: Number,
  paymentMethod: { type: String, default: 'COD' },
  status: { type: String, enum: ['pending', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
}, created));
