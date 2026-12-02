// npm run seed  (Node 20+, reads .env.local). Admin: admin@shopease.com / admin123
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const items = [
  ['Wireless Headphones', 'Electronics', 89.99], ['Smart Watch', 'Electronics', 149.5], ['Bluetooth Speaker', 'Electronics', 45],
  ['Running Shoes', 'Fashion', 79.9], ['Denim Jacket', 'Fashion', 64], ['Leather Backpack', 'Fashion', 110],
  ['Ceramic Mug Set', 'Home', 24.99], ['Desk Lamp', 'Home', 34.5], ['Throw Blanket', 'Home', 29],
  ['Yoga Mat', 'Sports', 22], ['Water Bottle', 'Sports', 18.75], ['Dumbbell Pair', 'Sports', 55],
];
(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const db = mongoose.connection.db;
  await db.collection('products').deleteMany({});
  await db.collection('products').insertMany(items.map(([name, category, price], i) => ({
    name, category, price, stock: 20, createdAt: new Date(Date.now() - i * 1000),
    description: `${name} - quality you can rely on, delivered to your door.`,
    image: `https://picsum.photos/seed/shopease${i}/600/600`,
  })));
  await db.collection('users').deleteOne({ email: 'admin@shopease.com' });
  await db.collection('users').insertOne({ name: 'Admin', email: 'admin@shopease.com', password: await bcrypt.hash('admin123', 10), role: 'admin', createdAt: new Date() });
  console.log('Seeded 12 products + admin (admin@shopease.com / admin123)');
  await mongoose.disconnect();
})().catch((e) => { console.error(e); process.exit(1); });
