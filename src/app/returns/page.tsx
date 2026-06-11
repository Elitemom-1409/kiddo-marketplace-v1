import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Returns Policy',
  description: 'Kiddo Kount returns and exchange policy for Print-on-Demand products. Learn how to return or exchange your custom items.',
};

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-gray-900 sm:text-5xl">
          <span className="bg-gradient-to-r from-kiddo-pink to-kiddo-purple bg-clip-text text-transparent">
            Returns
          </span>{' '}
          Policy
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Our commitment to your satisfaction
        </p>
      </div>

      <div className="mt-12 space-y-8">
        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">🔄 Returns Overview</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            This Returns Policy applies to Print-on-Demand (POD) products ordered directly through Kiddo Kount.
            For products purchased through our partner stores (Amazon, Flipkart, etc.), please refer to their
            respective return policies.
          </p>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">✅ Eligibility</h2>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Items must be returned within 7 days of delivery</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Items must be unused, unwashed, and in original condition</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Custom items with personalized designs are non-returnable unless defective</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Proof of purchase (order ID) is required</span>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">📝 How to Return</h2>
          <ol className="mt-4 space-y-3 text-gray-600 list-decimal list-inside">
            <li>Email us at returns@kiddokount.com with your order ID and reason for return</li>
            <li>Include photos of the item if reporting a defect or damage</li>
            <li>Our team will review and share a return authorization within 24-48 hours</li>
            <li>Pack the item securely and ship it to the address provided</li>
            <li>Once received and inspected, your refund will be processed within 5-7 business days</li>
          </ol>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">💰 Refunds</h2>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Refunds are processed to the original payment method</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Processing time: 5-7 business days after we receive the return</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Shipping charges are non-refundable unless the return is due to our error</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Refunds for COD orders will be processed via bank transfer</span>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">🛡️ Damaged or Defective Items</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            If you receive a damaged or defective item, please contact us within 48 hours of delivery
            with photos. We will arrange a free replacement or full refund, including return shipping costs.
          </p>
        </section>

        <section className="rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">Need help?</h2>
          <p className="mt-2 text-gray-600">
            Have a question about returns? Check our <Link href="/faq" className="text-kiddo-pink underline hover:text-kiddo-purple">FAQ</Link> or{' '}
            <Link href="/contact" className="text-kiddo-pink underline hover:text-kiddo-purple">contact us</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
