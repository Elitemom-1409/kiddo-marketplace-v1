import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
      {/* Decorative floating elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="floating absolute left-[10%] top-[15%] text-4xl opacity-30">✨</span>
        <span className="floating-delayed absolute right-[15%] top-[20%] text-5xl opacity-25">🎀</span>
        <span className="floating absolute bottom-[25%] left-[20%] text-4xl opacity-30" style={{ animationDelay: '1s' }}>🧸</span>
        <span className="floating absolute bottom-[15%] right-[10%] text-3xl opacity-25" style={{ animationDelay: '3s' }}>🌈</span>
        <span className="floating-delayed absolute left-[40%] top-[10%] text-2xl opacity-20">⭐</span>
        <span className="floating absolute right-[30%] top-[60%] text-3xl opacity-20" style={{ animationDelay: '4s' }}>🎈</span>

        {/* Decorative circles */}
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-kiddo-pink/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-kiddo-purple/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-kiddo-blue/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-kiddo-pink/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-kiddo-pink shadow-sm backdrop-blur-sm">
          <span className="text-base">🛒</span>
          Price Comparison Across 10+ Stores
        </div>
        <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="gradient-text">Discover Magic for Your Little Ones!</span>
        </h1>

        {/* Subheading */}
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
          Compare prices, find deals, and shop the cutest products for kids aged 0-10
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-kiddo-pink to-kiddo-purple px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-kiddo-pink/30 transition-all hover:scale-105 hover:shadow-xl hover:shadow-kiddo-pink/40"
          >
            Shop Now
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
          <Link
            href="/compare"
            className="group inline-flex items-center gap-2 rounded-full border-2 border-kiddo-purple/40 bg-white/70 px-8 py-3.5 text-base font-semibold text-kiddo-purple shadow-sm backdrop-blur-sm transition-all hover:border-kiddo-purple hover:bg-white hover:shadow-lg"
          >
            Compare Prices
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-4 border-t border-white/40 pt-10">
          <div>
            <p className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">10+</p>
            <p className="text-sm text-gray-500">Stores Compared</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">500+</p>
            <p className="text-sm text-gray-500">Products</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-gray-900 sm:text-3xl">50K+</p>
            <p className="text-sm text-gray-500">Happy Parents</p>
          </div>
        </div>
      </div>
    </section>
  );
}
