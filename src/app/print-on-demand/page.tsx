'use client';

import { useState } from 'react';
import Image from 'next/image';
import { podProducts } from '@/data/products';
import { formatPrice } from '@/lib/utils';
import { Palette, Type, Sparkles, Printer, Star, Check } from 'lucide-react';

const COLORS = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#1A1A1A' },
  { name: 'Pink', hex: '#FF6B9D' },
  { name: 'Blue', hex: '#4ECDC4' },
  { name: 'Purple', hex: '#A78BFA' },
  { name: 'Yellow', hex: '#FFE66D' },
  { name: 'Coral', hex: '#FF8A5C' },
  { name: 'Mint', hex: '#6EE7B7' },
];

export default function PrintOnDemandPage() {
  const [selectedColor, setSelectedColor] = useState(COLORS[0].hex);
  const [customText, setCustomText] = useState('');

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-yellow-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 py-16">
        <div className="stars" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-1.5 text-white text-sm mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Made just for your little star</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
            Print on Demand
          </h1>
          <p className="text-orange-100 text-lg md:text-xl max-w-3xl mx-auto mb-8">
            Create one-of-a-kind products for your child. Design custom
            t-shirts, mugs, caps, and bags with names, colors, and artwork
            that they&apos;ll love. Every piece is made especially for you!
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-white/90 text-sm">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-300" />
              <span>100% Organic Cotton</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-300" />
              <span>Free Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-300" />
              <span>5-7 Day Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-green-300" />
              <span>Easy Returns</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Product Grid */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-display font-bold text-gray-800 mb-3">
              Choose Your Canvas
            </h2>
            <div className="section-divider" />
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Select a product to personalize. Each item is made to order with
              premium materials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {podProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 card-hover group"
              >
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-50 to-orange-50">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-bold text-pink-600 shadow-sm">
                    From {formatPrice(product.basePrice)}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.options.map((opt) => (
                      <span
                        key={opt}
                        className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full"
                      >
                        {opt}
                      </span>
                    ))}
                  </div>
                  <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white text-sm font-semibold py-2.5 rounded-xl hover:from-pink-600 hover:to-purple-600 transition-all shadow-md shadow-pink-200 hover:shadow-lg hover:shadow-pink-300 active:scale-[0.98]">
                    Customize Now ✨
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Custom Design Tool */}
        <div className="glass rounded-3xl p-8 mb-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-display font-bold text-gray-800 mb-2">
              🎨 Custom Design Tool
            </h2>
            <p className="text-gray-500 text-sm">
              Preview your design before ordering. Pick a color and add text!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Preview Area */}
            <div className="bg-gray-100 rounded-2xl aspect-square flex items-center justify-center relative overflow-hidden">
              <div
                className="absolute inset-0"
                style={{ backgroundColor: selectedColor }}
              />
              {/* Placeholder t-shirt shape */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="w-40 h-48 rounded-t-[60px] rounded-b-sm border-2 border-dashed border-white/40 flex items-center justify-center">
                  <Printer className="w-12 h-12 text-white/60" />
                </div>
                {customText && (
                  <span className="text-white font-bold text-lg tracking-wide px-4 py-1 bg-white/20 backdrop-blur-sm rounded-lg">
                    {customText}
                  </span>
                )}
                {!customText && (
                  <span className="text-white/40 text-sm">
                    Your design preview
                  </span>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-6">
              {/* Color Picker */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                  <Palette className="w-4 h-4 text-pink-500" />
                  Choose Color
                </label>
                <div className="flex flex-wrap gap-3">
                  {COLORS.map((color) => (
                    <button
                      key={color.hex}
                      onClick={() => setSelectedColor(color.hex)}
                      className={`w-10 h-10 rounded-full border-2 transition-all ${
                        selectedColor === color.hex
                          ? 'border-pink-500 scale-110 shadow-md'
                          : 'border-gray-200 hover:scale-105'
                      }`}
                      style={{ backgroundColor: color.hex }}
                      title={color.name}
                    >
                      {selectedColor === color.hex && (
                        <span className="flex items-center justify-center">
                          <Check
                            className={`w-4 h-4 ${
                              color.hex === '#FFFFFF' ||
                              color.hex === '#FFE66D'
                                ? 'text-gray-800'
                                : 'text-white'
                            }`}
                          />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Text Input */}
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                  <Type className="w-4 h-4 text-pink-500" />
                  Add Custom Text
                </label>
                <input
                  type="text"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Enter your child's name or message..."
                  className="w-full px-4 py-3 bg-white rounded-xl border border-gray-200 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition-all"
                  maxLength={30}
                />
                <p className="text-xs text-gray-400 mt-1">
                  {customText.length}/30 characters
                </p>
              </div>

              {/* Design Tips */}
              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-5 border border-pink-100">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 text-pink-500 fill-pink-500" />
                  <span className="font-semibold text-sm text-gray-700">
                    Design Tips
                  </span>
                </div>
                <ul className="text-xs text-gray-500 space-y-1.5">
                  <li>✨ Use short names or initials for best results</li>
                  <li>🎨 Light colors work well on dark garments</li>
                  <li>📐 Text will be centered on the final product</li>
                  <li>💡 Add emojis for extra cuteness factor!</li>
                </ul>
              </div>

              <button className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold py-3 rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 active:scale-[0.98] text-sm">
                Add to Cart —{' '}
                {formatPrice(
                  podProducts[0]?.basePrice ?? 399
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Process Section */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              step: '01',
              title: 'Design It',
              desc: 'Choose your product, pick colors, and add text or upload artwork.',
              color: 'from-pink-500 to-rose-500',
            },
            {
              step: '02',
              title: 'We Print It',
              desc: 'Our team prints your design on premium quality products.',
              color: 'from-purple-500 to-indigo-500',
            },
            {
              step: '03',
              title: 'We Ship It',
              desc: 'Packed with love and delivered to your doorstep within a week.',
              color: 'from-blue-500 to-cyan-500',
            },
          ].map((step) => (
            <div
              key={step.step}
              className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center card-hover"
            >
              <div
                className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}
              >
                <span className="text-white font-display font-bold text-lg">
                  {step.step}
                </span>
              </div>
              <h3 className="font-display font-semibold text-gray-800 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
