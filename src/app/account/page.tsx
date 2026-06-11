'use client';

import Link from 'next/link';
import { User, Package, Heart, MapPin, Settings, LogOut } from 'lucide-react';

const accountLinks = [
  { icon: Package, label: 'My Orders', desc: 'View your order history', href: '/account/orders' },
  { icon: Heart, label: 'Wishlist', desc: 'Products you have saved', href: '/account/wishlist' },
  { icon: MapPin, label: 'Addresses', desc: 'Manage saved addresses', href: '/account/addresses' },
  { icon: Settings, label: 'Settings', desc: 'Profile and preferences', href: '/account/settings' },
];

export default function AccountPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-kiddo-pink to-kiddo-purple text-2xl text-white">
          <User className="h-8 w-8" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900">My Account</h1>
          <p className="text-gray-600">Welcome back! Manage your profile and orders.</p>
        </div>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {accountLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="group flex items-start gap-4 rounded-2xl border border-pink-100 bg-white/60 p-6 transition-all hover:border-kiddo-pink/30 hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pink-50 text-kiddo-pink transition-colors group-hover:bg-kiddo-pink group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h2 className="font-semibold text-gray-900">{link.label}</h2>
                <p className="mt-1 text-sm text-gray-600">{link.desc}</p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-pink-100 bg-white/60 p-6">
        <h2 className="font-display text-lg font-bold text-gray-900">Quick Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/products"
            className="rounded-full bg-gradient-to-r from-kiddo-pink to-kiddo-purple px-5 py-2 text-sm font-semibold text-white transition-all hover:scale-105"
          >
            Browse Products
          </Link>
          <Link
            href="/cart"
            className="rounded-full border-2 border-kiddo-pink/30 px-5 py-2 text-sm font-semibold text-kiddo-pink transition-all hover:bg-pink-50"
          >
            View Cart
          </Link>
          <Link
            href="/orders"
            className="rounded-full border-2 border-kiddo-pink/30 px-5 py-2 text-sm font-semibold text-kiddo-pink transition-all hover:bg-pink-50"
          >
            My Orders
          </Link>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <button className="flex items-center gap-2 rounded-full px-6 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-red-50 hover:text-red-500">
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
