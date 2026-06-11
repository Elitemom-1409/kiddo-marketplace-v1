import Link from 'next/link';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { cn, CATEGORIES } from '@/lib/utils';

const companyLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
  { href: '/blog', label: 'Blog' },
];

const supportLinks = [
  { href: '/faq', label: 'FAQ' },
  { href: '/shipping', label: 'Shipping' },
  { href: '/returns', label: 'Returns' },
];

const socialLinks = [
  { href: '#', icon: Facebook, label: 'Facebook', color: 'hover:text-blue-600' },
  { href: '#', icon: Instagram, label: 'Instagram', color: 'hover:text-pink-600' },
  { href: '#', icon: Twitter, label: 'Twitter', color: 'hover:text-sky-500' },
  { href: '#', icon: Youtube, label: 'Youtube', color: 'hover:text-red-600' },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-kiddo-purple/10 via-kiddo-pink/5 to-kiddo-blue/10">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Column 1: Shop */}
          <div>
            <h3 className="font-display text-lg font-semibold text-gray-900">Shop</h3>
            <ul className="mt-4 space-y-3">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.id}`}
                    className="text-sm text-gray-600 transition-colors hover:text-kiddo-pink"
                  >
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Company */}
          <div>
            <h3 className="font-display text-lg font-semibold text-gray-900">Company</h3>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 transition-colors hover:text-kiddo-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div>
            <h3 className="font-display text-lg font-semibold text-gray-900">Support</h3>
            <ul className="mt-4 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-600 transition-colors hover:text-kiddo-pink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="font-display text-lg font-semibold text-gray-900">Connect</h3>
            <div className="mt-4 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-full bg-white/70 text-gray-600 shadow-sm transition-all hover:scale-110',
                    social.color
                  )}
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-500">
              Stay connected for the cutest deals and newest arrivals!
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-white/40 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl">🧸</span>
              <span className="font-display text-base font-bold bg-gradient-to-r from-kiddo-pink to-kiddo-purple bg-clip-text text-transparent">
                Kiddo Kount
              </span>
            </Link>
            <p className="text-center text-sm text-gray-500">
              &copy; 2026 Kiddo Kount. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


