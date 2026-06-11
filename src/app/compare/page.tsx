'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { products } from '@/data/products';
import { formatPrice, ECOMMERCE_SITES } from '@/lib/utils';
import { Search, ChevronDown, TrendingDown, Star, ExternalLink, IndianRupee } from 'lucide-react';

export default function ComparePage() {
  const [selectedSlug, setSelectedSlug] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  const selectedProduct = useMemo(
    () => products.find((p) => p.slug === selectedSlug) ?? null,
    [selectedSlug]
  );

  const productOptions = useMemo(() => {
    if (!searchTerm.trim()) return products;
    const q = searchTerm.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const priceEntries = useMemo(() => {
    if (!selectedProduct) return [];
    return ECOMMERCE_SITES.map((site) => ({
      site,
      price: selectedProduct.prices[site.id] ?? null,
    })).filter((e) => e.price !== null) as {
      site: (typeof ECOMMERCE_SITES)[number];
      price: number;
    }[];
  }, [selectedProduct]);

  const lowestPrice = useMemo(
    () => (priceEntries.length ? Math.min(...priceEntries.map((e) => e.price)) : 0),
    [priceEntries]
  );

  const highestPrice = useMemo(
    () => (priceEntries.length ? Math.max(...priceEntries.map((e) => e.price)) : 0),
    [priceEntries]
  );

  const savings = highestPrice - lowestPrice;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 py-14">
        <div className="stars" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-3">
            💰 Price Comparison
          </h1>
          <p className="text-indigo-100 text-lg max-w-2xl mx-auto">
            Never overpay! Compare prices across Amazon, Flipkart, Meesho, and more to find the best deal.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Product Selector */}
        <div className="glass rounded-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="flex items-center gap-2 shrink-0">
              <IndianRupee className="w-5 h-5 text-pink-500" />
              <span className="font-display font-semibold text-gray-700">
                Select a Product
              </span>
            </div>
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent"
              />
            </div>
            <div className="relative w-full sm:w-72">
              <select
                value={selectedSlug}
                onChange={(e) => {
                  setSelectedSlug(e.target.value);
                  setSearchTerm('');
                }}
                className="w-full appearance-none bg-white rounded-xl border border-gray-200 px-4 py-2.5 pr-10 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent cursor-pointer"
              >
                <option value="">-- Choose a product --</option>
                {productOptions.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.name} ({formatPrice(p.ourPrice)})
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Comparison Table */}
        {selectedProduct && priceEntries.length > 0 ? (
          <div>
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Lowest Price</p>
                <p className="text-2xl font-bold text-green-600 font-display">
                  {formatPrice(lowestPrice)}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {priceEntries.find((e) => e.price === lowestPrice)?.site.name}
                </p>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Highest Price</p>
                <p className="text-2xl font-bold text-red-500 font-display">
                  {formatPrice(highestPrice)}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {priceEntries.find((e) => e.price === highestPrice)?.site.name}
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-5 border border-green-100 shadow-sm">
                <p className="text-xs text-green-600 uppercase tracking-wider mb-1">You Save</p>
                <p className="text-2xl font-bold text-emerald-600 font-display">
                  {formatPrice(savings)}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="w-3.5 h-3.5 text-green-500" />
                  <span className="text-xs text-green-600">
                    {savings > 0
                      ? `${Math.round((savings / highestPrice) * 100)}% off highest`
                      : 'Same price everywhere'}
                  </span>
                </div>
              </div>
            </div>

            {/* Product Info Card */}
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="relative w-32 h-32 shrink-0 rounded-xl overflow-hidden bg-gray-100">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">
                    {selectedProduct.name}
                  </h2>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                    {selectedProduct.description}
                  </p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-sm font-medium text-gray-700">
                        {selectedProduct.rating}
                      </span>
                      <span className="text-xs text-gray-400">
                        ({selectedProduct.reviewCount} reviews)
                      </span>
                    </div>
                    <span className="text-sm text-gray-400">
                      Our Price:{' '}
                      <span className="font-bold text-pink-600">
                        {formatPrice(selectedProduct.ourPrice)}
                      </span>
                    </span>
                    {selectedProduct.originalPrice > selectedProduct.ourPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        MRP: {formatPrice(selectedProduct.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Price Table */}
            <div className="glass rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                      Store
                    </th>
                    <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                      Price
                    </th>
                    <th className="text-center px-6 py-4 text-sm font-semibold text-gray-600">
                      Savings vs Lowest
                    </th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">
                      Visit
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {priceEntries.map((entry, index) => {
                    const isLowest = entry.price === lowestPrice;
                    const diff = entry.price - lowestPrice;
                    const isLast = index === priceEntries.length - 1;
                    return (
                      <tr
                        key={entry.site.id}
                        className={`${
                          isLowest
                            ? 'bg-green-50/80'
                            : 'bg-white/50'
                        } ${
                          !isLast ? 'border-b border-gray-100' : ''
                        } hover:bg-gray-50/80 transition-colors`}
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-3 h-3 rounded-full shrink-0"
                              style={{ backgroundColor: entry.site.color }}
                            />
                            <span className="font-medium text-sm text-gray-800">
                              {entry.site.name}
                            </span>
                            {isLowest && (
                              <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                BEST PRICE
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <span
                            className={`text-base font-bold font-display ${
                              isLowest ? 'text-green-600' : 'text-gray-700'
                            }`}
                          >
                            {formatPrice(entry.price)}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {isLowest ? (
                            <span className="text-green-600 text-sm font-medium">
                              🎯 Lowest
                            </span>
                          ) : (
                            <span className="text-red-400 text-sm">
                              +{formatPrice(diff)}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <a
                            href={entry.site.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-sm text-indigo-500 hover:text-indigo-600 font-medium transition-colors"
                          >
                            Shop
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <IndianRupee className="w-10 h-10 text-purple-400" />
            </div>
            <h3 className="text-2xl font-display font-bold text-gray-400 mb-2">
              Select a product to compare
            </h3>
            <p className="text-gray-400 text-sm max-w-md mx-auto">
              Choose a product from the dropdown above to see prices across
              Amazon, Flipkart, Meesho, Myntra, and 6+ other stores. Find the
              best deal and save money!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
