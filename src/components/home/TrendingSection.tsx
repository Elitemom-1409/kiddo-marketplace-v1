'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';
import { products, type Product } from '@/data/products';
import { formatPrice, getDiscountPercentage, cn } from '@/lib/utils';

export default function TrendingSection() {
  const trendingProducts = products.filter((p) => p.isTrending);

  return (
    <section className="bg-gradient-to-b from-purple-50/50 to-white px-4 py-16 sm:px-6 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="font-display text-3xl font-bold text-gray-900 sm:text-4xl">
              🔥 Trending Now
            </h2>
            <div className="section-divider mt-4 sm:mx-0" />
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-1 text-sm font-semibold text-kiddo-pink transition-colors hover:text-kiddo-purple"
          >
            View All
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {/* Products grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {trendingProducts.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product }: { product: Product }) {
  const discount = getDiscountPercentage(product.originalPrice, product.ourPrice);

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group rounded-2xl bg-white shadow-sm transition-all hover:shadow-lg"
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden rounded-t-2xl bg-gray-50">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        {/* Discount badge */}
        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-full bg-gradient-to-r from-kiddo-pink to-kiddo-coral px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
            -{discount}%
          </span>
        )}
        {product.isNew && (
          <span className="absolute right-2 top-2 rounded-full bg-kiddo-blue px-2.5 py-1 text-[11px] font-bold text-white shadow-sm">
            New
          </span>
        )}
      </div>

      {/* Product info */}
      <div className="p-3 sm:p-4">
        <h3 className="line-clamp-1 text-sm font-semibold text-gray-900 sm:text-base">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="mt-1 flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
          <span className="text-xs font-medium text-gray-600">
            {product.rating} ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm font-bold text-gray-900 sm:text-base">
            {formatPrice(product.ourPrice)}
          </span>
          {product.originalPrice > product.ourPrice && (
            <span className="text-xs text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
