'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle, Package, Truck, Calendar, ShoppingBag, Sparkles } from 'lucide-react';

export default function OrderConfirmationPage() {
  const orderNumber = 'KK' + Date.now().toString(36).toUpperCase();

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background confetti-like decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Sparkles className="absolute top-20 left-10 w-6 h-6 text-yellow-300 animate-pulse" />
        <Sparkles className="absolute top-40 right-20 w-4 h-4 text-pink-300 animate-pulse delay-100" />
        <Sparkles className="absolute bottom-32 left-1/4 w-5 h-5 text-purple-300 animate-pulse delay-200" />
        <Sparkles className="absolute top-1/3 right-1/4 w-7 h-7 text-green-300 animate-pulse delay-150" />
        <Sparkles className="absolute bottom-20 right-10 w-4 h-4 text-blue-300 animate-pulse delay-300" />
        {/* Decorative circles */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-pink-100 rounded-full opacity-50" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-purple-100 rounded-full opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-50 rounded-full opacity-30" />
      </div>

      <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 p-8 md:p-12 max-w-lg w-full text-center">
        {/* Success Icon */}
        <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Order Confirmed! 🎉
        </h1>
        <p className="text-gray-500 mb-8">
          Thank you for shopping at Kiddo Kount! Your order has been placed successfully.
        </p>

        {/* Order Details */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-2xl p-6 mb-8 space-y-4">
          <div className="flex items-center gap-3">
            <Package className="w-5 h-5 text-pink-500" />
            <div className="text-left">
              <p className="text-xs text-gray-400">Order Number</p>
              <p className="font-bold text-gray-800">{orderNumber}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Truck className="w-5 h-5 text-purple-500" />
            <div className="text-left">
              <p className="text-xs text-gray-400">Estimated Delivery</p>
              <p className="font-bold text-gray-800">3-5 Business Days</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-green-500" />
            <div className="text-left">
              <p className="text-xs text-gray-400">Order Date</p>
              <p className="font-bold text-gray-800">
                {new Date().toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
          </div>
        </div>

        {/* What happens next */}
        <div className="text-left mb-8">
          <h3 className="font-semibold text-gray-800 mb-3">What happens next?</h3>
          <ol className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-pink-100 text-pink-600 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
              You will receive an order confirmation email shortly.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-pink-100 text-pink-600 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
              We&apos;ll send you a shipping notification once your order is dispatched.
            </li>
            <li className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-pink-100 text-pink-600 text-xs flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
              Your package will arrive within 3-5 business days.
            </li>
          </ol>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            <ShoppingBag className="w-5 h-5" />
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 text-gray-500 hover:text-pink-600 transition-colors text-sm"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
