import Link from 'next/link';
import HeroSection from '@/components/home/HeroSection';
import CategoriesSection from '@/components/home/CategoriesSection';
import TrendingSection from '@/components/home/TrendingSection';

const benefits = [
  {
    icon: '💰',
    title: 'Price Comparison',
    description:
      'Compare prices across 10+ stores including Amazon, Flipkart, Meesho & more to ensure you always get the best deal.',
  },
  {
    icon: '🏆',
    title: 'Best Deals',
    description:
      'We curate the best deals and discounts so you never miss out on savings for your little ones.',
  },
  {
    icon: '✅',
    title: 'Quality Products',
    description:
      'Every product is carefully selected for quality, safety, and age-appropriateness for kids aged 0-10.',
  },
  {
    icon: '🚚',
    title: 'Free Delivery',
    description:
      'Many of our products come with free delivery options. Check product pages for specific shipping details.',
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <TrendingSection />

      {/* Why Kiddo Kount? */}
      <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-gray-900 sm:text-4xl">
              Why Kiddo Kount?
            </h2>
            <div className="section-divider mt-4" />
            <p className="mt-4 text-lg text-gray-600">
              We make parenting easier and shopping smarter
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="card-hover glass rounded-2xl p-6 text-center"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-purple-100 text-2xl">
                  {benefit.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-gray-900">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-kiddo-pink via-kiddo-purple to-kiddo-blue px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Ready to Find the Perfect Products?
          </h2>
          <p className="mt-4 text-lg text-white/80">
            Join thousands of happy parents who save time and money shopping for their kids.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-semibold text-kiddo-pink shadow-lg transition-all hover:scale-105 hover:shadow-xl"
            >
              Start Shopping
              <span>→</span>
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 px-8 py-3.5 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
            >
              Compare Prices
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
