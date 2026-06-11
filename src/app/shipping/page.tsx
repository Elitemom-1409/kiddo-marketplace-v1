import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shipping Policy',
  description: 'Learn about Kiddo Kount shipping policies — delivery timelines, shipping charges, and coverage areas for Print-on-Demand orders.',
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-gray-900 sm:text-5xl">
          <span className="bg-gradient-to-r from-kiddo-pink to-kiddo-purple bg-clip-text text-transparent">
            Shipping
          </span>{' '}
          Policy
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          How we deliver your Print-on-Demand products
        </p>
      </div>

      <div className="mt-12 space-y-8">
        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">📦 Shipping Overview</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            This Shipping Policy applies to Print-on-Demand (POD) products ordered directly through Kiddo Kount.
            For products purchased through our partner stores (Amazon, Flipkart, etc.), please refer to their
            respective shipping policies.
          </p>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">📍 Coverage Area</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We currently ship across India, including all states and union territories. International shipping
            is not available at this time.
          </p>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">⏱️ Delivery Timelines</h2>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span><strong>Standard Shipping:</strong> 5-8 business days after production</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span><strong>Express Shipping:</strong> 3-5 business days (additional charges apply)</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span><strong>Production Time:</strong> 2-3 business days for printing and quality check</span>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">💰 Shipping Charges</h2>
          <ul className="mt-4 space-y-3 text-gray-600">
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Free shipping on orders above ₹499</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Standard shipping: ₹49 for orders below ₹499</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-1 text-kiddo-pink">•</span>
              <span>Express shipping: ₹99 flat rate</span>
            </li>
          </ul>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">📋 Tracking</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Once your order is shipped, you will receive an email with a tracking number and a link to
            track your package. You can also track your order by contacting our support team.
          </p>
        </section>

        <section className="rounded-2xl bg-white/60 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">❓ Delays and Issues</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            While we strive to meet all delivery timelines, occasional delays may occur due to factors
            beyond our control (festive seasons, natural disasters, courier partner issues). If your
            order is delayed beyond the estimated delivery date, please <Link href="/contact" className="text-kiddo-pink underline hover:text-kiddo-purple">contact us</Link> and we will make it right.
          </p>
        </section>

        <section className="rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 p-6">
          <h2 className="font-display text-xl font-bold text-gray-900">Need help?</h2>
          <p className="mt-2 text-gray-600">
            Have a question about shipping? Check our <Link href="/faq" className="text-kiddo-pink underline hover:text-kiddo-purple">FAQ</Link> or{' '}
            <Link href="/contact" className="text-kiddo-pink underline hover:text-kiddo-purple">contact us</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
