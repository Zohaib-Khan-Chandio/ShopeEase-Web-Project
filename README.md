# ShopEase

Next.js 14 (App Router) + MongoDB Atlas (Mongoose) + Tailwind. JWT in an httpOnly cookie, bcrypt hashing, zod validation, COD checkout.

## Run locally
1. Requires Node 20+. Run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in `MONGODB_URI` and `JWT_SECRET`.
3. `npm run seed` (adds 12 products and admin `admin@shopease.com` / `admin123`).
4. `npm run dev`, then open http://localhost:3000. Check the build with `npm run build`.

## MongoDB Atlas setup
1. Create a free account and an M0 cluster at https://cloud.mongodb.com.
2. Database Access: add a user with a password (read/write to any database).
3. Network Access: add your IP for local use (use `0.0.0.0/0` for Vercel, see below).
4. Connect > Drivers: copy the connection string, insert user/password, and add `/shopease` before the `?`. Put it in `MONGODB_URI`.

## Deploy to Vercel
1. Push the project to GitHub.
2. In Atlas, Network Access > Add IP Address > **Allow access from anywhere (`0.0.0.0/0`)**. Vercel uses dynamic IPs.
3. On https://vercel.com click Add New > Project, then import the repo (framework is auto-detected as Next.js).
4. Under Environment Variables add `MONGODB_URI` and `JWT_SECRET` (a long random string).
5. Click Deploy. Seed once from your machine with `npm run seed` (it uses the same Atlas database).
6. Change the seeded admin password after your first login.

## Structure
`app/api` route handlers · `lib` db, models, API helpers · `components` UI · `app/*` pages · `middleware.js` redirects logged-out users · `scripts/seed.js`
