import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions',
  description: 'Find answers to common questions about Kiddo Kount — how price comparison works, ordering, payments, print-on-demand, and more.',
};

const faqs = [
  {
    q: 'What is Kiddo Kount?',
    a: 'Kiddo Kount is India\'s smartest kids\' products marketplace. We aggregate products from 10+ e-commerce stores (Amazon, Flipkart, Meesho, Tata Cliq, Paytm Mall, and more) so you can compare prices and find the best deals — all in one place.',
  },
  {
    q: 'How does price comparison work?',
    a: 'Our platform automatically pulls product listings and prices from multiple trusted e-commerce websites. You can view side-by-side price comparisons for any product, sorted by price, and click through to purchase from the store of your choice.',
  },
  {
    q: 'Do you sell products directly?',
    a: 'No, Kiddo Kount does not sell products directly. We are a comparison and discovery platform. When you click "Buy Now" on a product, you are redirected to the partner store (Amazon, Flipkart, etc.) to complete your purchase. The exception is our Print-on-Demand service, where orders are fulfilled by our POD partners.',
  },
  {
    q: 'Is Kiddo Kount free to use?',
    a: 'Absolutely! Kiddo Kount is completely free for shoppers. We earn a small commission from partner stores when you make a purchase through our links — at no extra cost to you.',
  },
  {
    q: 'What is Print-on-Demand (POD)?',
    a: 'Print-on-Demand lets you customise products like t-shirts, mugs, phone cases, and notebooks with your favourite designs. You can choose from our collection or upload your own design. Each item is printed and shipped just for you!',
  },
  {
    q: 'How do I track my order?',
    a: 'For purchases made through partner stores (Amazon, Flipkart, etc.), please check the order status directly on that website using your order ID. For Print-on-Demand orders, you will receive tracking details via email once your item is shipped.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'Purchases on partner store websites use their respective payment methods (credit/debit cards, UPI, net banking, COD, etc.). For Print-on-Demand orders processed through our platform, we accept UPI, credit/debit cards, and net banking via Razorpay.',
  },
  {
    q: 'Can I return a product?',
    a: 'Return policies vary by partner store. Please check the return policy on the store\'s website before making a purchase. For our Print-on-Demand products, please see our <a href="/returns" class="text-kiddo-pink underline hover:text-kiddo-purple">Returns Policy</a>.',
  },
  {
    q: 'How do I contact customer support?',
    a: 'You can reach us via our <a href="/contact" class="text-kiddo-pink underline hover:text-kiddo-purple">Contact page</a>, email us at hello@kiddokount.com, or call our toll-free number +91-1800-123-KIDDO. We\'re here to help!',
  },
  {
    q: 'How can I list my products on Kiddo Kount?',
    a: 'If you\'re a seller or brand interested in listing your kids\' products, please reach out to us through our Contact page. We\'d love to hear from you!',
  },
];

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-gray-900 sm:text-5xl">
          Frequently Asked{' '}
          <span className="bg-gradient-to-r from-kiddo-pink to-kiddo-purple bg-clip-text text-transparent">
            Questions
          </span>
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Everything you need to know about Kiddo Kount
        </p>
      </div>

      <div className="mt-12 space-y-4">
        {faqs.map((faq, idx) => (
          <details
            key={idx}
            className="group rounded-2xl border border-pink-100 bg-white/60 p-6 transition-all hover:border-pink-200 [&[open]]:border-kiddo-pink/30"
          >
            <summary className="flex cursor-pointer items-center justify-between text-left font-semibold text-gray-900">
              <span>{faq.q}</span>
              <span className="ml-4 shrink-0 text-kiddo-pink transition-transform group-open:rotate-45">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </span>
            </summary>
            <p
              className="mt-4 text-gray-600 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: faq.a }}
            />
          </details>
        ))}
      </div>

      <div className="mt-12 text-center rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 p-8">
        <h2 className="font-display text-xl font-bold text-gray-900">Still have questions?</h2>
        <p className="mt-2 text-gray-600">We&apos;d love to help. Reach out to us!</p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-full bg-gradient-to-r from-kiddo-pink to-kiddo-purple px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
}
