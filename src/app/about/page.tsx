import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Kiddo Kount — the best marketplace for kids products in India with price comparison across top e-commerce stores.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-gray-900 sm:text-5xl">
          About <span className="bg-gradient-to-r from-kiddo-pink to-kiddo-purple bg-clip-text text-transparent">Kiddo Kount</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          India&apos;s smartest kids&apos; products marketplace
        </p>
      </div>

      <div className="mt-16 space-y-12">
        <section>
          <h2 className="font-display text-2xl font-bold text-gray-900">Our Story</h2>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Kiddo Kount was born from a simple idea — every parent deserves an easy way to find the best products for their
            children at the best prices. We saw how hard it was for Indian parents to compare prices across different
            online stores, read genuine reviews, and discover quality products all in one place.
          </p>
          <p className="mt-4 text-gray-600 leading-relaxed">
            Our platform aggregates products from Amazon, Flipkart, Meesho, Tata Cliq, Paytm Mall, and over 10 other
            leading e-commerce stores so you can find the perfect product at the perfect price — without opening a dozen tabs.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-gray-900">What We Offer</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[
              { emoji: '🛒', title: 'Price Comparison', text: 'Compare prices across 10+ Indian e-commerce stores instantly.' },
              { emoji: '🎨', title: 'Print-on-Demand', text: 'Customise t-shirts, mugs, and more with your child\'s favourite designs.' },
              { emoji: '📚', title: 'Parenting Blog', text: 'Tips, guides, and reviews written by parents for parents.' },
              { emoji: '🔒', title: 'Safe Shopping', text: 'We only link to trusted and verified stores. Your data stays safe.' },
              { emoji: '🎯', title: 'Best Deals', text: 'We surface the best discounts and offers so you never overpay.' },
              { emoji: '💬', title: 'Community Driven', text: 'Real reviews from real parents help you make informed choices.' },
            ].map((item) => (
              <div key={item.title} className="glass rounded-2xl p-6">
                <span className="text-3xl">{item.emoji}</span>
                <h3 className="mt-3 font-semibold text-gray-900">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-gray-900">Our Values</h2>
          <div className="mt-6 space-y-4">
            {[
              { value: '🎯', title: 'Put Parents First', desc: 'Everything we do is designed to make parenting easier and more joyful.' },
              { value: '🛡️', title: 'Transparency', desc: 'We show you exactly where a product is sold, at what price, and with what delivery options.' },
              { value: '🌟', title: 'Quality Over Quantity', desc: 'We curate products carefully so you see only the best options for your little ones.' },
              { value: '🌏', title: 'Made for India', desc: 'Our platform supports Indian stores, Indian sizes, Indian payment methods, and Indian parents.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 rounded-xl bg-white/60 p-4">
                <span className="text-2xl">{item.value}</span>
                <div>
                  <h3 className="font-semibold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="text-center">
          <h2 className="font-display text-2xl font-bold text-gray-900">Ready to explore?</h2>
          <p className="mt-2 text-gray-600">Start comparing prices and discover amazing products for your kids.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="rounded-full bg-gradient-to-r from-kiddo-pink to-kiddo-purple px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:scale-105 hover:shadow-lg"
            >
              Browse Products
            </Link>
            <Link
              href="/contact"
              className="rounded-full border-2 border-kiddo-pink/30 px-6 py-3 text-sm font-semibold text-kiddo-pink transition-all hover:bg-pink-50"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
