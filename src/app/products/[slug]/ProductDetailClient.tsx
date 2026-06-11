'use client';

import { use, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';
import { formatPrice, getDiscountPercentage, ECOMMERCE_SITES } from '@/lib/utils';
import {
  Star,
  TrendingUp,
  ShoppingCart,
  BarChart3,
  CheckCircle,
  XCircle,
  ChevronRight,
  Tag,
  Truck,
  Shield,
  RotateCcw,
} from 'lucide-react';

type ProductDetailClientProps = {
  params: Promise<{ slug: string }>;
};

export default function ProductDetailClient({ params }: ProductDetailClientProps) {
  const { slug } = use(params);

  const product = useMemo(
    () => products.find((p) => p.slug === slug) ?? null,
    [slug]
  );

  if (!product) {
    notFound();
  }

  const discount = getDiscountPercentage(product.originalPrice, product.ourPrice);

  const sitePrices = useMemo(
    () =>
      ECOMMERCE_SITES.map((site) => ({
        site,
        price: product.prices[site.id] ?? null,
      })).filter((e) => e.price !== null) as {
        site: (typeof ECOMMERCE_SITES)[number];
        price: number;
      }[],
    [product]
  );

  const lowestPrice = Math.min(...sitePrices.map((e) => e.price));
  const highestPrice = Math.max(...sitePrices.map((e) => e.price));

  // Generate star rating display
  const fullStars = Math.floor(product.rating);
  const hasHalfStar = product.rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <nav className="flex items-center gap-2 text-sm text-gray-400">
          <Link href="/" className="hover:text-pink-500 transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/products" className="hover:text-pink-500 transition-colors">
            Products
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-gray-600 font-medium truncate max-w-[200px]">
            {product.name}
          </span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left - Image */}
          <div>
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-100 shadow-xl shadow-pink-100/50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {discount > 0 && (
                  <span className="bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    -{discount}% OFF
                  </span>
                )}
                {product.isNew && (
                  <span className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    ✨ New Arrival
                  </span>
                )}
              </div>
              {product.isTrending && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                  🔥 Trending
                </div>
              )}
            </div>
          </div>

          {/* Right - Details */}
          <div className="space-y-6">
            {/* Title & Rating */}
            <div>
              <h1 className="text-3xl md:text-4xl font-display font-bold text-gray-800 mb-3">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-0.5">
                  {[...Array(fullStars)].map((_, i) => (
                    <Star
                      key={`full-${i}`}
                      className="w-5 h-5 text-amber-400 fill-amber-400"
                    />
                  ))}
                  {hasHalfStar && (
                    <Star className="w-5 h-5 text-amber-400 fill-amber-400/50" />
                  )}
                  {[...Array(emptyStars)].map((_, i) => (
                    <Star
                      key={`empty-${i}`}
                      className="w-5 h-5 text-gray-200"
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold text-gray-700">
                  {product.rating}
                </span>
                <span className="text-sm text-gray-400">
                  ({product.reviewCount.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            {/* Price Display */}
            <div className="glass rounded-2xl p-5">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-bold text-pink-600 font-display">
                  {formatPrice(product.ourPrice)}
                </span>
                {product.originalPrice > product.ourPrice && (
                  <>
                    <span className="text-lg text-gray-400 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                    <span className="text-sm font-semibold text-green-600 bg-green-100 px-2 py-0.5 rounded-full">
                      Save {formatPrice(product.originalPrice - product.ourPrice)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs text-gray-400">
                Inclusive of all taxes • Free shipping on orders above ₹499
              </p>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wider">
                Description
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Product Info Tags */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Tag className="w-4 h-4 text-pink-400" />
                <span className="capitalize">{product.category}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <TrendingUp className="w-4 h-4 text-purple-400" />
                <span>{product.ageGroup} years</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                {product.inStock ? (
                  <>
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-green-600 font-medium">In Stock</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-red-500" />
                    <span className="text-red-500 font-medium">Out of Stock</span>
                  </>
                )}
              </div>
            </div>

            {/* Tags */}
            {product.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-gray-100 text-gray-500 px-2.5 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button className="flex-1 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold py-3.5 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all shadow-lg shadow-pink-200 hover:shadow-xl hover:shadow-pink-300 active:scale-[0.98] flex items-center justify-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Add to Cart — {formatPrice(product.ourPrice)}
              </button>
              <Link
                href={`/compare?product=${product.slug}`}
                className="flex-1 bg-white border-2 border-purple-200 text-purple-600 font-semibold py-3.5 rounded-xl hover:border-purple-400 hover:bg-purple-50 transition-all flex items-center justify-center gap-2 active:scale-[0.98]"
              >
                <BarChart3 className="w-5 h-5" />
                Compare Prices
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="text-center p-3 bg-white rounded-xl border border-gray-100">
                <Truck className="w-5 h-5 text-pink-400 mx-auto mb-1" />
                <p className="text-[10px] text-gray-500">Free Delivery</p>
              </div>
              <div className="text-center p-3 bg-white rounded-xl border border-gray-100">
                <Shield className="w-5 h-5 text-pink-400 mx-auto mb-1" />
                <p className="text-[10px] text-gray-500">1 Year Warranty</p>
              </div>
              <div className="text-center p-3 bg-white rounded-xl border border-gray-100">
                <RotateCcw className="w-5 h-5 text-pink-400 mx-auto mb-1" />
                <p className="text-[10px] text-gray-500">7-Day Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Price Comparison Table */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">
              💰 Price Comparison
            </h2>
            <div className="section-divider" />
            <p className="text-gray-500 mt-3 text-sm">
              See how our price stacks up against other stores
            </p>
          </div>

          <div className="glass rounded-2xl overflow-hidden max-w-3xl mx-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50/50">
                  <th className="text-left px-5 py-3.5 text-sm font-semibold text-gray-600">
                    Store
                  </th>
                  <th className="text-center px-5 py-3.5 text-sm font-semibold text-gray-600">
                    Price
                  </th>
                  <th className="text-center px-5 py-3.5 text-sm font-semibold text-gray-600">
                    Vs Lowest
                  </th>
                </tr>
              </thead>
              <tbody>
                {sitePrices.map((entry, idx) => {
                  const isLowest = entry.price === lowestPrice;
                  const isLast = idx === sitePrices.length - 1;
                  return (
                    <tr
                      key={entry.site.id}
                      className={`${
                        isLowest ? 'bg-green-50/80' : 'bg-white/50'
                      } ${!isLast ? 'border-b border-gray-100' : ''} hover:bg-gray-50/70 transition-colors`}
                    >
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-3 h-3 rounded-full shrink-0"
                            style={{ backgroundColor: entry.site.color }}
                          />
                          <span className="text-sm font-medium text-gray-800">
                            {entry.site.name}
                          </span>
                          {isLowest && (
                            <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                              BEST
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <span
                          className={`text-base font-bold font-display ${
                            isLowest ? 'text-green-600' : 'text-gray-700'
                          }`}
                        >
                          {formatPrice(entry.price)}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        {isLowest ? (
                          <span className="text-green-600 text-sm font-medium">
                            🎯 Lowest
                          </span>
                        ) : (
                          <span className="text-red-400 text-sm">
                            +{formatPrice(entry.price - lowestPrice)}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Compare CTA */}
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500 mb-3">
              Our Price:{' '}
              <span className="font-bold text-pink-600">
                {formatPrice(product.ourPrice)}
              </span>
              {' — '}
              <span className="text-green-600">
                Save up to{' '}
                {formatPrice(highestPrice - product.ourPrice)}
              </span>
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-purple-500 hover:text-purple-600 font-medium text-sm transition-colors"
            >
              <BarChart3 className="w-4 h-4" />
              Compare all products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
