import Link from 'next/link';
export default function Success() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-3xl font-bold text-brand">Order placed</h1>
      <p className="mt-2">Thanks! Pay in cash when your order arrives.</p>
      <Link href="/orders" className="btn mt-6">View my orders</Link>
    </div>
  );
}
