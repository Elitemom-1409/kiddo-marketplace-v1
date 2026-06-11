import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = 'INR'): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + '...';
}

export function getDiscountPercentage(original: number, current: number): number {
  if (original <= 0) return 0;
  return Math.round(((original - current) / original) * 100);
}

export const CATEGORIES = [
  { id: 'clothing', name: 'Clothing', icon: '👕', subcategories: ['T-Shirts', 'Dresses', 'Shorts', 'Skirts', 'Ethnic Wear', 'Winter Wear'] },
  { id: 'toys', name: 'Toys & Games', icon: '🧸', subcategories: ['Educational Toys', 'Dolls', 'Action Figures', 'Board Games', 'Outdoor Play'] },
  { id: 'baby', name: 'Baby Products', icon: '👶', subcategories: ['Diapers', 'Baby Care', 'Feeding', 'Nursery', 'Strollers'] },
  { id: 'stationery', name: 'Stationery', icon: '✏️', subcategories: ['Pencils', 'Pens', 'Notebooks', 'Art Supplies', 'School Bags'] },
  { id: 'footwear', name: 'Footwear', icon: '👟', subcategories: ['Sneakers', 'Sandals', 'School Shoes', 'Party Shoes'] },
  { id: 'accessories', name: 'Accessories', icon: '🎀', subcategories: ['Hair Clips', 'Watches', 'Sunglasses', 'Jewelry', 'Caps'] },
  { id: 'print-on-demand', name: 'Print on Demand', icon: '🖨️', subcategories: ['Custom T-Shirts', 'Custom Mugs', 'Custom Caps', 'Custom Bags'] },
];

export const ECOMMERCE_SITES = [
  { id: 'amazon', name: 'Amazon', color: '#FF9900', url: 'https://amazon.in' },
  { id: 'flipkart', name: 'Flipkart', color: '#2874F0', url: 'https://flipkart.com' },
  { id: 'meesho', name: 'Meesho', color: '#E91E63', url: 'https://meesho.com' },
  { id: 'myntra', name: 'Myntra', color: '#E4405F', url: 'https://myntra.com' },
  { id: 'ajio', name: 'AJIO', color: '#E91E63', url: 'https://ajio.com' },
  { id: 'snapdeal', name: 'Snapdeal', color: '#E43B2F', url: 'https://snapdeal.com' },
  { id: 'tata_cliq', name: 'Tata Cliq', color: '#1D4E9F', url: 'https://tatacliq.com' },
  { id: 'shopclues', name: 'ShopClues', color: '#F57C00', url: 'https://shopclues.com' },
  { id: 'paytm_mall', name: 'Paytm Mall', color: '#00BAF2', url: 'https://paytmmall.com' },
  { id: 'limeroad', name: 'Limeroad', color: '#FF6B9D', url: 'https://limeroad.com' },
];
