import './globals.css';
import Providers from '@/components/Providers';
import Navbar from '@/components/Navbar';
export const metadata = { title: 'ShopEase', description: 'Everyday essentials, paid on delivery' };
export default function RootLayout({ children }) {
  return (
    <html lang="en"><body className="flex min-h-screen flex-col">
      <Providers>
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
        <footer className="mt-10 bg-ink px-4 py-8 text-center text-sm text-slate-300">ShopEase · Cash on delivery · Support 24/7</footer>
      </Providers>
    </body></html>
  );
}
