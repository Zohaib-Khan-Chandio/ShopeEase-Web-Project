# ShopEase

Deployed Website Link: https://shope-ease-web-project-zeta.vercel.app/ 

Next.js 14 (App Router) + MongoDB Atlas (Mongoose) + Tailwind. JWT in an httpOnly cookie, bcrypt hashing, zod validation, COD checkout.

## Run locally
1. Requires Node 20+. Run `npm install`.
2. Copy `.env.example` to `.env.local` and fill in `MONGODB_URI` and `JWT_SECRET`.
3. `npm run seed` (adds 12 products and admin `admin@shopease.com` / `admin123`).
4. `npm run dev`, then open http://localhost:3000. Check the build with `npm run build`.


## Structure
`app/api` route handlers · `lib` db, models, API helpers · `components` UI · `app/*` pages · `middleware.js` redirects logged-out users · `scripts/seed.js`
