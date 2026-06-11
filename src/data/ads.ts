export interface AdBanner {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  position: 'hero' | 'sidebar' | 'inline' | 'footer' | 'between-products';
  category: string;
  active: boolean;
  startDate: string;
  endDate: string;
  impressions: number;
  clicks: number;
  backgroundColor: string;
  textColor: string;
}

export const adBanners: AdBanner[] = [
  {
    id: 'ad001',
    title: 'Summer Sale - Up to 50% Off',
    description: 'Beat the heat with amazing deals on summer essentials! Shop t-shirts, shorts, sandals & more.',
    image: 'https://images.unsplash.com/photo-1600612253971-422e7f7faeb6?w=400',
    link: '/products?category=clothing',
    position: 'hero',
    category: 'seasonal',
    active: true,
    startDate: '2026-04-01',
    endDate: '2026-07-31',
    impressions: 0,
    clicks: 0,
    backgroundColor: 'from-orange-400 to-pink-500',
    textColor: 'text-white',
  },
  {
    id: 'ad002',
    title: 'New Toy Arrivals!',
    description: 'Discover the latest educational toys that kids love. STEM, puzzles & more!',
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400',
    link: '/products?category=toys',
    position: 'sidebar',
    category: 'new-arrivals',
    active: true,
    startDate: '2026-05-01',
    endDate: '2026-08-30',
    impressions: 0,
    clicks: 0,
    backgroundColor: 'from-purple-400 to-blue-500',
    textColor: 'text-white',
  },
  {
    id: 'ad003',
    title: 'Print-on-Demand - Create Now!',
    description: 'Design custom t-shirts, mugs & more for your little ones. Unique gifts made just for them!',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400',
    link: '/print-on-demand',
    position: 'inline',
    category: 'pod',
    active: true,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    impressions: 0,
    clicks: 0,
    backgroundColor: 'from-teal-400 to-cyan-500',
    textColor: 'text-white',
  },
  {
    id: 'ad004',
    title: 'Baby Essentials - New Parent Guide',
    description: 'Everything you need for your little one. Diapers, feeding, nursery & more at best prices.',
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=400',
    link: '/products?category=baby',
    position: 'footer',
    category: 'baby',
    active: true,
    startDate: '2026-01-01',
    endDate: '2026-12-31',
    impressions: 0,
    clicks: 0,
    backgroundColor: 'from-pink-400 to-rose-500',
    textColor: 'text-white',
  },
  {
    id: 'ad005',
    title: 'School Prep - Backpack Deals',
    description: 'Back to school? Get the best backpacks, lunch boxes & stationery at lowest prices!',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    link: '/products?category=stationery',
    position: 'between-products',
    category: 'seasonal',
    active: true,
    startDate: '2026-03-01',
    endDate: '2026-06-30',
    impressions: 0,
    clicks: 0,
    backgroundColor: 'from-yellow-400 to-orange-500',
    textColor: 'text-white',
  },
  {
    id: 'ad006',
    title: 'Festive Collection - Diwali Special',
    description: 'Traditional outfits, gifts & more for the festival season. Shop kurta sets, jewelry & accessories!',
    image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988f7?w=400',
    link: '/products?category=clothing',
    position: 'hero',
    category: 'seasonal',
    active: true,
    startDate: '2026-09-01',
    endDate: '2026-11-30',
    impressions: 0,
    clicks: 0,
    backgroundColor: 'from-red-500 to-pink-600',
    textColor: 'text-white',
  },
];
