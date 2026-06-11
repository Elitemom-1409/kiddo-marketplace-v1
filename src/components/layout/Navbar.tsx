'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ShoppingCart, User, Menu, X, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/compare', label: 'Compare' },
  { href: '/print-on-demand', label: 'Print-on-Demand' },
  { href: '/blog', label: 'Blog' },
  { href: '/rag', label: 'AI Q&A', icon: Sparkles },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <nav className="sticky top-0 z-50 w-full">
      <div className="glass border-b border-white/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Left: Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🧸</span>
              <span className="font-display text-xl font-bold bg-gradient-to-r from-kiddo-pink to-kiddo-purple bg-clip-text text-transparent">
                Kiddo Kount
              </span>
            </Link>

            {/* Center: Nav Links (desktop) */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group flex items-center gap-1.5 text-sm font-medium text-gray-700 transition-colors hover:text-kiddo-pink"
                >
                  {link.icon && <link.icon className="h-3.5 w-3.5 opacity-0 -translate-y-0.5 transition-all group-hover:opacity-100 group-hover:translate-y-0" />}
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Right: Icons */}
            <div className="flex items-center gap-4">
              <Link
                href="/products"
                className="rounded-full p-2 text-gray-600 transition-colors hover:bg-pink-50 hover:text-kiddo-pink"
              >
                <Search className="h-5 w-5" />
              </Link>
              <Link
                href="/cart"
                className="relative rounded-full p-2 text-gray-600 transition-colors hover:bg-pink-50 hover:text-kiddo-pink"
              >
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-kiddo-pink text-[10px] font-bold text-white">
                    {itemCount}
                  </span>
                )}
              </Link>
              <Link
                href="/account"
                className="hidden rounded-full p-2 text-gray-600 transition-colors hover:bg-pink-50 hover:text-kiddo-pink sm:block"
              >
                <User className="h-5 w-5" />
              </Link>
              {/* Mobile menu toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="rounded-full p-2 text-gray-600 transition-colors hover:bg-pink-50 hover:text-kiddo-pink md:hidden"
              >
                {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          className={cn(
            'overflow-hidden transition-all duration-300 ease-in-out md:hidden',
            isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          )}
        >
          <div className="space-y-1 border-t border-white/20 bg-white/90 px-4 pb-4 pt-2 backdrop-blur-md">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-kiddo-pink"
              >
                {link.icon && <link.icon className="h-4 w-4 text-kiddo-purple" />}
                {link.label}
              </Link>
            ))}
            <Link
              href="/account"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-pink-50 hover:text-kiddo-pink sm:hidden"
            >
              Account
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
