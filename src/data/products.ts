export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  subcategory: string;
  ageGroup: string;
  gender: 'boys' | 'girls' | 'unisex';
  prices: Record<string, number>;
  originalPrice: number;
  ourPrice: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  isTrending: boolean;
  isNew: boolean;
  tags: string[];
}

export const products: Product[] = [
  // ===== CLOTHING =====
  {
    id: 'p001',
    name: 'Unicorn Rainbow T-Shirt',
    slug: 'unicorn-rainbow-t-shirt',
    description: 'Magical unicorn printed t-shirt for girls. Made from 100% organic cotton with a soft touch finish. Features a vibrant rainbow unicorn design that every little girl will adore.',
    image: 'https://images.unsplash.com/photo-1622055537747-5bb8e7b1a612?w=400',
    category: 'clothing',
    subcategory: 'T-Shirts',
    ageGroup: '2-10',
    gender: 'girls',
    prices: { amazon: 599, flipkart: 549, meesho: 449, myntra: 649, ajio: 529 },
    originalPrice: 799,
    ourPrice: 449,
    rating: 4.8,
    reviewCount: 1256,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['unicorn', 'rainbow', 'cotton', 'cute'],
  },
  {
    id: 'p002',
    name: 'Dinosaur Adventure T-Shirt',
    slug: 'dinosaur-adventure-t-shirt',
    description: 'Roar-some dinosaur printed t-shirt for boys. Features a friendly T-Rex with a volcano background. Pre-shrunk cotton with reinforced seams for active play.',
    image: 'https://images.unsplash.com/photo-1622763905627-d4e27e36e926?w=400',
    category: 'clothing',
    subcategory: 'T-Shirts',
    ageGroup: '2-10',
    gender: 'boys',
    prices: { amazon: 549, flipkart: 499, meesho: 399, snapdeal: 429, shopclues: 379 },
    originalPrice: 699,
    ourPrice: 399,
    rating: 4.7,
    reviewCount: 982,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['dinosaur', 'adventure', 'boys', 'cotton'],
  },
  {
    id: 'p003',
    name: 'Fairy Princess Dress',
    slug: 'fairy-princess-dress',
    description: 'Enchanting fairy princess dress with sparkly tulle skirt and satin bodice. Features a beautiful floral crown pattern and butterfly wings detail. Perfect for parties and dress-up.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
    category: 'clothing',
    subcategory: 'Dresses',
    ageGroup: '2-8',
    gender: 'girls',
    prices: { amazon: 1299, flipkart: 1149, meesho: 999, myntra: 1399, ajio: 1099 },
    originalPrice: 1799,
    ourPrice: 999,
    rating: 4.9,
    reviewCount: 2156,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['fairy', 'princess', 'party', 'sparkly'],
  },
  {
    id: 'p004',
    name: 'Space Explorer Hoodie',
    slug: 'space-explorer-hoodie',
    description: 'Astronaut-themed hoodie with glow-in-the-dark stars. Features a cozy fleece lining and a hidden pocket for treasures. The hood has cute alien ears!',
    image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=400',
    category: 'clothing',
    subcategory: 'Winter Wear',
    ageGroup: '2-10',
    gender: 'unisex',
    prices: { amazon: 899, flipkart: 849, meesho: 749, tata_cliq: 949, paytm_mall: 799 },
    originalPrice: 1299,
    ourPrice: 749,
    rating: 4.6,
    reviewCount: 834,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['space', 'astronaut', 'hoodie', 'glow'],
  },
  {
    id: 'p005',
    name: 'Tutu Skirt with Sequins',
    slug: 'tutu-skirt-sequins',
    description: 'Dreamy tutu skirt with layers of soft tulle and shimmering sequins. Elastic waistband for comfort. Pairs perfectly with any top for a complete look.',
    image: 'https://images.unsplash.com/photo-1578836537282-3171d77e863b?w=400',
    category: 'clothing',
    subcategory: 'Skirts',
    ageGroup: '2-8',
    gender: 'girls',
    prices: { amazon: 649, flipkart: 599, meesho: 449, myntra: 699, limeroad: 529 },
    originalPrice: 899,
    ourPrice: 449,
    rating: 4.5,
    reviewCount: 654,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['tutu', 'sequins', 'skirt', 'dance'],
  },
  {
    id: 'p006',
    name: 'Cargo Shorts with Pockets',
    slug: 'cargo-shorts-pockets',
    description: 'Durable cargo shorts with 6 pockets for all their treasures. Reinforced knees and adjustable waistband. Perfect for school and play.',
    image: 'https://images.unsplash.com/photo-1624372065627-7f3c4b88ae3f?w=400',
    category: 'clothing',
    subcategory: 'Shorts',
    ageGroup: '2-10',
    gender: 'boys',
    prices: { amazon: 499, flipkart: 449, meesho: 349, snapdeal: 399, shopclues: 329 },
    originalPrice: 699,
    ourPrice: 349,
    rating: 4.4,
    reviewCount: 1123,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['cargo', 'pockets', 'shorts', 'boys'],
  },
  {
    id: 'p025',
    name: 'Cotton Jogger Set with Hood',
    slug: 'cotton-jogger-set-hood',
    description: 'Comfortable two-piece jogger set with pullover hoodie. Soft cotton blend with elastic waistband and ribbed cuffs. Perfect for playdates and casual outings.',
    image: 'https://images.unsplash.com/photo-1596357395769-5e3e9fe1d7a0?w=400',
    category: 'clothing',
    subcategory: 'Sets',
    ageGroup: '2-10',
    gender: 'unisex',
    prices: { amazon: 899, flipkart: 799, meesho: 649, myntra: 949, ajio: 749 },
    originalPrice: 1299,
    ourPrice: 649,
    rating: 4.6,
    reviewCount: 723,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['jogger', 'cotton', 'comfy', 'set'],
  },
  {
    id: 'p026',
    name: 'Kurta Pajama Set - Ethnic',
    slug: 'kurta-pajama-set-ethnic',
    description: 'Beautiful ethnic kurta pajama set for festive occasions. Features intricate embroidery on soft cotton fabric. Includes matching pajama and dupatta for girls.',
    image: 'https://images.unsplash.com/photo-1600965962183-4b541b2d5757?w=400',
    category: 'clothing',
    subcategory: 'Ethnic Wear',
    ageGroup: '2-12',
    gender: 'unisex',
    prices: { amazon: 999, flipkart: 899, meesho: 749, myntra: 1099, limeroad: 849 },
    originalPrice: 1499,
    ourPrice: 749,
    rating: 4.7,
    reviewCount: 1567,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['ethnic', 'festival', 'kurta', 'traditional'],
  },
  {
    id: 'p027',
    name: 'Denim Jacket with Patches',
    slug: 'denim-jacket-patches',
    description: 'Cool denim jacket with fun embroidered patches. Features a soft fleece lining and adjustable snap buttons. Distressed look with adorable animal patches.',
    image: 'https://images.unsplash.com/photo-1551029506-0807df4e2033?w=400',
    category: 'clothing',
    subcategory: 'Winter Wear',
    ageGroup: '3-12',
    gender: 'unisex',
    prices: { amazon: 1299, flipkart: 1149, meesho: 999, tata_cliq: 1399, paytm_mall: 1099 },
    originalPrice: 1799,
    ourPrice: 999,
    rating: 4.5,
    reviewCount: 892,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['denim', 'jacket', 'patches', 'trendy'],
  },
  {
    id: 'p028',
    name: 'Boho Floral Maxi Dress',
    slug: 'boho-floral-maxi-dress',
    description: 'Free-spirited boho maxi dress with floral print. Features ruffled sleeves, tiered skirt, and a comfy elastic waist. Perfect for summer days and family photos.',
    image: 'https://images.unsplash.com/photo-1618354691792-d1d42acfd2ff?w=400',
    category: 'clothing',
    subcategory: 'Dresses',
    ageGroup: '2-10',
    gender: 'girls',
    prices: { amazon: 799, flipkart: 699, meesho: 599, myntra: 849, ajio: 649 },
    originalPrice: 1199,
    ourPrice: 599,
    rating: 4.8,
    reviewCount: 2100,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['boho', 'floral', 'maxi', 'summer'],
  },
  // ===== TOYS =====
  {
    id: 'p007',
    name: 'Montessori Wooden Block Set',
    slug: 'montessori-wooden-block-set',
    description: '100-piece natural wooden building blocks in rainbow colors. Encourages creativity, fine motor skills, and spatial reasoning. Non-toxic paints and child-safe edges.',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
    category: 'toys',
    subcategory: 'Educational Toys',
    ageGroup: '1-6',
    gender: 'unisex',
    prices: { amazon: 1499, flipkart: 1399, meesho: 1199, myntra: 1599, ajio: 1299 },
    originalPrice: 1999,
    ourPrice: 1199,
    rating: 4.8,
    reviewCount: 3456,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['montessori', 'wooden', 'blocks', 'educational'],
  },
  {
    id: 'p008',
    name: 'Interactive Baby Doll Set',
    slug: 'interactive-baby-doll-set',
    description: 'Lifelike baby doll that coos and giggles. Comes with a feeding bottle, diaper, and cute outfit. Encourages nurturing play and empathy.',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400',
    category: 'toys',
    subcategory: 'Dolls',
    ageGroup: '2-8',
    gender: 'girls',
    prices: { amazon: 999, flipkart: 929, meesho: 799, myntra: 1099, limeroad: 849 },
    originalPrice: 1499,
    ourPrice: 799,
    rating: 4.7,
    reviewCount: 2890,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['doll', 'interactive', 'baby', 'nurturing'],
  },
  {
    id: 'p009',
    name: 'Superhero Action Figure Set',
    slug: 'superhero-action-figure-set',
    description: 'Set of 6 poseable superhero action figures with accessories. Each figure is 12cm tall with multiple points of articulation. Includes a playset backdrop.',
    image: 'https://images.unsplash.com/photo-1608889335941-32ac5f2fb2ae?w=400',
    category: 'toys',
    subcategory: 'Action Figures',
    ageGroup: '3-10',
    gender: 'boys',
    prices: { amazon: 799, flipkart: 749, meesho: 599, snapdeal: 649, tata_cliq: 849 },
    originalPrice: 1199,
    ourPrice: 599,
    rating: 4.6,
    reviewCount: 1678,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['superhero', 'action figures', 'boys'],
  },
  {
    id: 'p010',
    name: 'Kids Coding Robot',
    slug: 'kids-coding-robot',
    description: 'Teach coding fundamentals with this friendly robot. Program with colorful coding cards or the companion app. Teaches sequencing, loops, and conditionals. Ages 4+.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400',
    category: 'toys',
    subcategory: 'Educational Toys',
    ageGroup: '4-10',
    gender: 'unisex',
    prices: { amazon: 2499, flipkart: 2299, meesho: 1999, myntra: 2699, paytm_mall: 2199 },
    originalPrice: 3499,
    ourPrice: 1999,
    rating: 4.9,
    reviewCount: 892,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['robot', 'coding', 'stem', 'educational'],
  },
  {
    id: 'p011',
    name: 'Unicorn Night Light Projector',
    slug: 'unicorn-night-light-projector',
    description: 'Magical unicorn night light that projects stars on the ceiling. Features 8 color modes and a built-in timer. Soft silicone body safe for nursery.',
    image: 'https://images.unsplash.com/photo-1592311028882-6b0bd3a8a453?w=400',
    category: 'toys',
    subcategory: 'Educational Toys',
    ageGroup: '0-8',
    gender: 'unisex',
    prices: { amazon: 1299, flipkart: 1149, meesho: 999, ajio: 1199, myntra: 1399 },
    originalPrice: 1799,
    ourPrice: 999,
    rating: 4.7,
    reviewCount: 4567,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['unicorn', 'night light', 'projector', 'stars'],
  },
  {
    id: 'p012',
    name: 'Board Game - Animal Adventure',
    slug: 'board-game-animal-adventure',
    description: 'A cooperative board game where players work together to save endangered animals. Teaches teamwork, counting, and animal conservation. 2-6 players, ages 4+.',
    image: 'https://images.unsplash.com/photo-1606503153255-59d8b2c4c9b7?w=400',
    category: 'toys',
    subcategory: 'Board Games',
    ageGroup: '4-10',
    gender: 'unisex',
    prices: { amazon: 699, flipkart: 649, meesho: 549, snapdeal: 599, shopclues: 499 },
    originalPrice: 999,
    ourPrice: 499,
    rating: 4.5,
    reviewCount: 1234,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['board game', 'animals', 'cooperative', 'family'],
  },
  {
    id: 'p029',
    name: 'Remote Control Racing Car',
    slug: 'remote-control-racing-car',
    description: 'High-speed RC racing car with 2.4GHz remote control. Rechargeable battery with 30-minute runtime. Durable build with shock absorbers. Perfect for outdoor play.',
    image: 'https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=400',
    category: 'toys',
    subcategory: 'Remote Control',
    ageGroup: '4-12',
    gender: 'boys',
    prices: { amazon: 999, flipkart: 899, meesho: 749, snapdeal: 849, tata_cliq: 1099 },
    originalPrice: 1499,
    ourPrice: 749,
    rating: 4.4,
    reviewCount: 2341,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['rc car', 'remote control', 'racing', 'outdoor'],
  },
  {
    id: 'p030',
    name: 'STEM Science Kit - Volcano',
    slug: 'stem-science-kit-volcano',
    description: 'Hands-on science kit that lets kids create their own erupting volcano! Includes baking soda, citric acid, measuring tools, and a detailed instruction booklet. Ages 6+.',
    image: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?w=400',
    category: 'toys',
    subcategory: 'Educational Toys',
    ageGroup: '6-12',
    gender: 'unisex',
    prices: { amazon: 599, flipkart: 549, meesho: 449, myntra: 649, paytm_mall: 499 },
    originalPrice: 899,
    ourPrice: 449,
    rating: 4.6,
    reviewCount: 1876,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['stem', 'science', 'volcano', 'experiment'],
  },
  {
    id: 'p031',
    name: 'Plush Teddy Bear - 24 Inch',
    slug: 'plush-teddy-bear-24-inch',
    description: 'Extra-large 24-inch teddy bear with super-soft plush fur. Hypoallergenic filling and embroidered eyes for safety. A cuddly companion for sleep and play.',
    image: 'https://images.unsplash.com/photo-1565084888279-3b7e05e55e5a?w=400',
    category: 'toys',
    subcategory: 'Soft Toys',
    ageGroup: '0-12',
    gender: 'unisex',
    prices: { amazon: 999, flipkart: 899, meesho: 749, myntra: 1099, limeroad: 849 },
    originalPrice: 1499,
    ourPrice: 749,
    rating: 4.9,
    reviewCount: 5678,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['teddy', 'plush', 'soft toy', 'cuddly'],
  },
  // ===== BABY PRODUCTS =====
  {
    id: 'p013',
    name: 'Premium Diaper Mega Pack',
    slug: 'premium-diaper-mega-pack',
    description: 'Ultra-absorbent diapers with wetness indicator. Hypoallergenic and dermatologist-tested. Elastic waistband for comfort. Pack of 72 diapers.',
    image: 'https://images.unsplash.com/photo-1584828280378-b655f64ed6c3?w=400',
    category: 'baby',
    subcategory: 'Diapers',
    ageGroup: '0-3',
    gender: 'unisex',
    prices: { amazon: 899, flipkart: 849, meesho: 799, tata_cliq: 949, paytm_mall: 829 },
    originalPrice: 1299,
    ourPrice: 799,
    rating: 4.6,
    reviewCount: 7890,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['diapers', 'baby', 'premium'],
  },
  {
    id: 'p014',
    name: 'Baby Swing Rocker',
    slug: 'baby-swing-rocker',
    description: 'Automatic baby swing with 10 speeds and 15 melodies. Detachable toy bar with plush toys. Gentle rocking motion soothes baby to sleep. Removable and washable seat cover.',
    image: 'https://images.unsplash.com/photo-1596438459194-f275f413d14b?w=400',
    category: 'baby',
    subcategory: 'Nursery',
    ageGroup: '0-1',
    gender: 'unisex',
    prices: { amazon: 4999, flipkart: 4599, meesho: 3999, tata_cliq: 5299, ajio: 4799 },
    originalPrice: 6999,
    ourPrice: 3999,
    rating: 4.7,
    reviewCount: 2345,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['swing', 'rocker', 'baby', 'soothing'],
  },
  {
    id: 'p015',
    name: 'Baby Gift Hamper - Essentials',
    slug: 'baby-gift-hamper-essentials',
    description: 'The perfect baby shower gift! Includes 12-piece set: bodysuits, mittens, booties, hat, bib, burp cloth, swaddle blanket, and a soft teddy bear. Presented in a beautiful gift box.',
    image: 'https://images.unsplash.com/photo-1612538498456-e861e91f9b2d?w=400',
    category: 'baby',
    subcategory: 'Baby Care',
    ageGroup: '0-2',
    gender: 'unisex',
    prices: { amazon: 1999, flipkart: 1799, meesho: 1499, myntra: 2199, limeroad: 1699 },
    originalPrice: 2999,
    ourPrice: 1499,
    rating: 4.8,
    reviewCount: 5678,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['hamper', 'gift', 'newborn', 'essentials'],
  },
  {
    id: 'p016',
    name: 'Silicone Baby Feeding Set',
    slug: 'silicone-baby-feeding-set',
    description: 'Complete feeding set including bowl, plate, cup, and spoon - all made from food-grade silicone. Suction base prevents spills. BPA-free, dishwasher safe, and microwave safe.',
    image: 'https://images.unsplash.com/photo-1595272504398-1bda0f1aa5a5?w=400',
    category: 'baby',
    subcategory: 'Feeding',
    ageGroup: '0-3',
    gender: 'unisex',
    prices: { amazon: 649, flipkart: 599, meesho: 499, snapdeal: 549, shopclues: 449 },
    originalPrice: 899,
    ourPrice: 449,
    rating: 4.5,
    reviewCount: 3456,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['feeding', 'silicone', 'baby', 'BPA-free'],
  },
  {
    id: 'p032',
    name: 'Baby Bath Tub with Support',
    slug: 'baby-bath-tub-support',
    description: 'Ergonomic baby bathtub with non-slip surface and built-in support sling. Temperature-sensitive drain plug changes color if water is too hot. Folds flat for storage.',
    image: 'https://images.unsplash.com/photo-1574869042976-1fbb0e47e04c?w=400',
    category: 'baby',
    subcategory: 'Bath',
    ageGroup: '0-2',
    gender: 'unisex',
    prices: { amazon: 1299, flipkart: 1149, meesho: 999, tata_cliq: 1399, paytm_mall: 1099 },
    originalPrice: 1799,
    ourPrice: 999,
    rating: 4.6,
    reviewCount: 2134,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['bath', 'tub', 'baby', 'safety'],
  },
  {
    id: 'p033',
    name: 'Baby Monitor with Camera',
    slug: 'baby-monitor-camera',
    description: 'Smart baby monitor with 1080p HD camera, night vision, two-way audio, and temperature sensor. Connects to your phone via app. Range up to 300 meters.',
    image: 'https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=400',
    category: 'baby',
    subcategory: 'Nursery',
    ageGroup: '0-3',
    gender: 'unisex',
    prices: { amazon: 3499, flipkart: 3199, meesho: 2799, tata_cliq: 3699, ajio: 3299 },
    originalPrice: 4999,
    ourPrice: 2799,
    rating: 4.4,
    reviewCount: 1567,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['monitor', 'camera', 'baby', 'smart'],
  },
  {
    id: 'p034',
    name: 'Organic Baby Oil & Lotion Set',
    slug: 'organic-baby-oil-lotion-set',
    description: 'All-natural baby care set with organic coconut oil, calendula lotion, and gentle wash. Free from parabens, sulfates, and artificial fragrances. Dermatologist-approved.',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400',
    category: 'baby',
    subcategory: 'Baby Care',
    ageGroup: '0-3',
    gender: 'unisex',
    prices: { amazon: 599, flipkart: 549, meesho: 449, myntra: 649, snapdeal: 499 },
    originalPrice: 849,
    ourPrice: 449,
    rating: 4.7,
    reviewCount: 4321,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['organic', 'oil', 'lotion', 'natural'],
  },
  // ===== STATIONERY =====
  {
    id: 'p017',
    name: 'Art Set - 150 Piece',
    slug: 'art-set-150-piece',
    description: 'Complete art set in a wooden case. Includes 24 colored pencils, 24 crayons, 24 markers, 24 watercolor cakes, 12 pastels, 6 brushes, sharpener, eraser, and sketch pad.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400',
    category: 'stationery',
    subcategory: 'Art Supplies',
    ageGroup: '3-10',
    gender: 'unisex',
    prices: { amazon: 999, flipkart: 899, meesho: 749, myntra: 1099, ajio: 849 },
    originalPrice: 1499,
    ourPrice: 749,
    rating: 4.7,
    reviewCount: 4567,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['art', 'craft', 'creativity', 'drawing'],
  },
  {
    id: 'p018',
    name: 'Pencil Set - Dinosaur Design',
    slug: 'pencil-set-dinosaur-design',
    description: 'Set of 12 pre-sharpened #2 pencils with adorable dinosaur prints. Each pencil features a different dinosaur species. Eraser top and non-toxic paint.',
    image: 'https://images.unsplash.com/photo-1642866990490-6a17bacb97c6?w=400',
    category: 'stationery',
    subcategory: 'Pencils',
    ageGroup: '3-10',
    gender: 'unisex',
    prices: { amazon: 249, flipkart: 199, meesho: 149, snapdeal: 179, shopclues: 129 },
    originalPrice: 349,
    ourPrice: 129,
    rating: 4.4,
    reviewCount: 2890,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['pencils', 'dinosaur', 'stationery', 'school'],
  },
  {
    id: 'p019',
    name: 'Kids Backpack - Unicorn',
    slug: 'kids-backpack-unicorn',
    description: 'Magical unicorn backpack with 3D ears and horn! Lightweight with padded straps. Main compartment with inner pockets, front zip pocket, and mesh side pockets for water bottles.',
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=400',
    category: 'stationery',
    subcategory: 'School Bags',
    ageGroup: '2-8',
    gender: 'girls',
    prices: { amazon: 899, flipkart: 799, meesho: 649, myntra: 949, limeroad: 749 },
    originalPrice: 1299,
    ourPrice: 649,
    rating: 4.8,
    reviewCount: 3456,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['backpack', 'unicorn', 'school', 'cute'],
  },
  {
    id: 'p020',
    name: 'Kawaii Eraser Collection',
    slug: 'kawaii-eraser-collection',
    description: 'Set of 24 kawaii-shaped erasers in fun shapes: sushi, cats, pandas, unicorns, and more! Each eraser is 3cm. Perfect for collecting, trading, and gifting.',
    image: 'https://images.unsplash.com/photo-1603287681836-b174ce5074c2?w=400',
    category: 'stationery',
    subcategory: 'Art Supplies',
    ageGroup: '3-10',
    gender: 'unisex',
    prices: { amazon: 299, flipkart: 249, meesho: 199, snapdeal: 229, paytm_mall: 219 },
    originalPrice: 449,
    ourPrice: 199,
    rating: 4.6,
    reviewCount: 5678,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['kawaii', 'eraser', 'cute', 'collectible'],
  },
  {
    id: 'p035',
    name: 'Lunch Box Set with Bottle',
    slug: 'lunch-box-set-bottle',
    description: 'Complete lunch set with insulated lunch bag, 3-compartment BPA-free container, and 500ml water bottle. Cute animal prints. Leak-proof and easy to clean.',
    image: 'https://images.unsplash.com/photo-1605460375648-5d0d0a745d29?w=400',
    category: 'stationery',
    subcategory: 'School Bags',
    ageGroup: '3-12',
    gender: 'unisex',
    prices: { amazon: 699, flipkart: 649, meesho: 549, myntra: 749, ajio: 599 },
    originalPrice: 999,
    ourPrice: 549,
    rating: 4.5,
    reviewCount: 2345,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['lunch box', 'bottle', 'school', 'insulated'],
  },
  {
    id: 'p036',
    name: 'Watercolor Paint Set - 36 Colors',
    slug: 'watercolor-paint-set-36',
    description: 'Vibrant watercolor set with 36 rich colors in a portable tin. Includes 2 brushes and a mixing palette. Non-toxic and washable. Perfect for young artists.',
    image: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=400',
    category: 'stationery',
    subcategory: 'Art Supplies',
    ageGroup: '3-12',
    gender: 'unisex',
    prices: { amazon: 449, flipkart: 399, meesho: 349, myntra: 499, snapdeal: 379 },
    originalPrice: 649,
    ourPrice: 349,
    rating: 4.6,
    reviewCount: 3210,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['watercolor', 'paint', 'art', 'creative'],
  },
  // ===== FOOTWEAR =====
  {
    id: 'p021',
    name: 'Light-Up LED Sneakers',
    slug: 'light-up-led-sneakers',
    description: 'Cool LED sneakers that light up with every step! USB rechargeable with 7 color modes. Breathable mesh upper with cushioned sole. Available in multiple sizes.',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400',
    category: 'footwear',
    subcategory: 'Sneakers',
    ageGroup: '2-10',
    gender: 'unisex',
    prices: { amazon: 1599, flipkart: 1399, meesho: 1199, myntra: 1699, ajio: 1299 },
    originalPrice: 2499,
    ourPrice: 1199,
    rating: 4.7,
    reviewCount: 6789,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['sneakers', 'led', 'light-up', 'unisex'],
  },
  {
    id: 'p022',
    name: 'Rainbow Sandals with Flowers',
    slug: 'rainbow-sandals-flowers',
    description: 'Adorable rainbow strap sandals with 3D flower decoration. Adjustable velcro strap for easy on/off. Soft cushioned sole for all-day comfort.',
    image: 'https://images.unsplash.com/photo-1562183241-b937e955da0a?w=400',
    category: 'footwear',
    subcategory: 'Sandals',
    ageGroup: '2-8',
    gender: 'girls',
    prices: { amazon: 499, flipkart: 449, meesho: 349, myntra: 549, limeroad: 399 },
    originalPrice: 699,
    ourPrice: 349,
    rating: 4.5,
    reviewCount: 2345,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['sandals', 'rainbow', 'flowers', 'girls'],
  },
  {
    id: 'p037',
    name: 'School Shoes - Leather Black',
    slug: 'school-shoes-leather-black',
    description: 'Classic black leather school shoes with durable sole. Features padded collar, anti-slip rubber outsole, and buckle/velcro closure. Comfortable for all-day wear.',
    image: 'https://images.unsplash.com/photo-1608256244600-7e0bb11919b0?w=400',
    category: 'footwear',
    subcategory: 'School Shoes',
    ageGroup: '3-12',
    gender: 'unisex',
    prices: { amazon: 899, flipkart: 799, meesho: 699, myntra: 949, tata_cliq: 849 },
    originalPrice: 1299,
    ourPrice: 699,
    rating: 4.5,
    reviewCount: 3456,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['school', 'shoes', 'leather', 'formal'],
  },
  {
    id: 'p038',
    name: 'Party Shoes - Glitter Gold',
    slug: 'party-shoes-glitter-gold',
    description: 'Sparkly gold party shoes with glitter finish. Cushioned insole and non-slip sole. Features a dainty bow and elastic strap for a secure fit. Perfect for weddings and festivals.',
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2c1cf?w=400',
    category: 'footwear',
    subcategory: 'Party Shoes',
    ageGroup: '2-10',
    gender: 'girls',
    prices: { amazon: 799, flipkart: 699, meesho: 599, myntra: 849, limeroad: 649 },
    originalPrice: 1199,
    ourPrice: 599,
    rating: 4.6,
    reviewCount: 1890,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['party', 'glitter', 'shoes', 'girls'],
  },
  {
    id: 'p039',
    name: 'Sport Running Shoes - Boys',
    slug: 'sport-running-shoes-boys',
    description: 'Breathable mesh running shoes with cushioned midsole. Lightweight design with reflective strips for safety. Hook-and-loop closure for easy wear. Perfect for sports and play.',
    image: 'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400',
    category: 'footwear',
    subcategory: 'Sneakers',
    ageGroup: '4-12',
    gender: 'boys',
    prices: { amazon: 1199, flipkart: 1099, meesho: 949, myntra: 1299, snapdeal: 999 },
    originalPrice: 1799,
    ourPrice: 949,
    rating: 4.5,
    reviewCount: 2134,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['sports', 'running', 'shoes', 'boys'],
  },
  // ===== ACCESSORIES =====
  {
    id: 'p023',
    name: 'Sparkly Hair Clip Set',
    slug: 'sparkly-hair-clip-set',
    description: 'Set of 12 sparkly hair clips in assorted colors and designs. Includes bow, butterfly, flower, and star shapes. Non-slip grip and gentle on hair.',
    image: 'https://images.unsplash.com/photo-1583241800695-19f4d6e52788?w=400',
    category: 'accessories',
    subcategory: 'Hair Clips',
    ageGroup: '2-10',
    gender: 'girls',
    prices: { amazon: 299, flipkart: 249, meesho: 179, myntra: 349, limeroad: 199 },
    originalPrice: 449,
    ourPrice: 179,
    rating: 4.4,
    reviewCount: 4567,
    inStock: true,
    isTrending: true,
    isNew: false,
    tags: ['hair clips', 'sparkly', 'girls', 'accessories'],
  },
  {
    id: 'p024',
    name: 'Kids Smartwatch',
    slug: 'kids-smartwatch',
    description: 'Kid-friendly smartwatch with camera, games, step counter, and call function. IP67 waterproof. Parent-controlled contacts. 7-day battery life.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    category: 'accessories',
    subcategory: 'Watches',
    ageGroup: '4-10',
    gender: 'unisex',
    prices: { amazon: 1999, flipkart: 1799, meesho: 1499, tata_cliq: 2199, paytm_mall: 1699 },
    originalPrice: 2999,
    ourPrice: 1499,
    rating: 4.3,
    reviewCount: 1890,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['smartwatch', 'kids', 'tech', 'wearable'],
  },
  {
    id: 'p040',
    name: 'Kids Sunglasses - UV Protected',
    slug: 'kids-sunglasses-uv-protected',
    description: 'Stylish kids sunglasses with 100% UV400 protection. Flexible and shatter-resistant frame. Available in fun colors. Comes with a cute carry case and cleaning cloth.',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400',
    category: 'accessories',
    subcategory: 'Sunglasses',
    ageGroup: '2-10',
    gender: 'unisex',
    prices: { amazon: 399, flipkart: 349, meesho: 299, myntra: 449, snapdeal: 329 },
    originalPrice: 599,
    ourPrice: 299,
    rating: 4.5,
    reviewCount: 2890,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['sunglasses', 'uv protection', 'summer', 'style'],
  },
  {
    id: 'p041',
    name: 'Kids Jewelry Set - Princess',
    slug: 'kids-jewelry-set-princess',
    description: 'Enchanting princess jewelry set including necklace, bracelet, earrings (clip-on), and ring. Gold-tone with sparkling rhinestones. Hypoallergenic and nickel-free. Beautiful gift box.',
    image: 'https://images.unsplash.com/photo-1611652022419-c941d7a1f5bc?w=400',
    category: 'accessories',
    subcategory: 'Jewelry',
    ageGroup: '3-10',
    gender: 'girls',
    prices: { amazon: 499, flipkart: 449, meesho: 349, myntra: 549, limeroad: 399 },
    originalPrice: 799,
    ourPrice: 349,
    rating: 4.4,
    reviewCount: 3456,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['jewelry', 'princess', 'sparkly', 'gift'],
  },
  {
    id: 'p042',
    name: 'Kids Cap - Animal Ears Design',
    slug: 'kids-cap-animal-ears',
    description: 'Adorable baseball cap with cute animal ears! Cotton blend with adjustable snapback. Available in panda, bunny, and bear designs. UPF 50+ sun protection.',
    image: 'https://images.unsplash.com/photo-1556306535-0f09f537f0a3?w=400',
    category: 'accessories',
    subcategory: 'Caps',
    ageGroup: '2-8',
    gender: 'unisex',
    prices: { amazon: 349, flipkart: 299, meesho: 249, myntra: 399, ajio: 279 },
    originalPrice: 499,
    ourPrice: 249,
    rating: 4.6,
    reviewCount: 1980,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['cap', 'animal', 'sun protection', 'cute'],
  },
  {
    id: 'p043',
    name: 'Kids Wallet - Unicorn Design',
    slug: 'kids-wallet-unicorn-design',
    description: 'Adorable unicorn-themed wallet with zipper closure. Features multiple card slots, a coin pocket, and a detachable strap. Made from soft, durable vegan leather.',
    image: 'https://images.unsplash.com/photo-1623091486339-08d3b3a6c72f?w=400',
    category: 'accessories',
    subcategory: 'Wallets',
    ageGroup: '3-12',
    gender: 'girls',
    prices: { amazon: 299, flipkart: 249, meesho: 199, myntra: 349, limeroad: 229 },
    originalPrice: 449,
    ourPrice: 199,
    rating: 4.5,
    reviewCount: 1234,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['wallet', 'unicorn', 'purse', 'cute'],
  },
  // ===== NEW CATEGORY: BOOKS =====
  {
    id: 'p044',
    name: 'My First ABC Board Book',
    slug: 'my-first-abc-board-book',
    description: 'Colorful ABC board book with large letters and beautiful illustrations. Thick, durable pages perfect for little hands. Each page features a different animal for each letter.',
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400',
    category: 'toys',
    subcategory: 'Educational Toys',
    ageGroup: '0-4',
    gender: 'unisex',
    prices: { amazon: 299, flipkart: 249, meesho: 199, snapdeal: 229, shopclues: 179 },
    originalPrice: 449,
    ourPrice: 179,
    rating: 4.8,
    reviewCount: 4567,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['book', 'abc', 'educational', 'board book'],
  },
  {
    id: 'p045',
    name: 'Goodnight Stories - Bedtime Book',
    slug: 'goodnight-stories-bedtime-book',
    description: 'Collection of 20 soothing bedtime stories with moral lessons. Beautifully illustrated hardcover book. Each story takes 5 minutes to read. Perfect for establishing a bedtime routine.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400',
    category: 'toys',
    subcategory: 'Educational Toys',
    ageGroup: '2-8',
    gender: 'unisex',
    prices: { amazon: 399, flipkart: 349, meesho: 299, myntra: 449, paytm_mall: 329 },
    originalPrice: 599,
    ourPrice: 299,
    rating: 4.9,
    reviewCount: 6789,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['book', 'bedtime', 'stories', 'children'],
  },
  {
    id: 'p046',
    name: 'Activity Book - Mazes & Puzzles',
    slug: 'activity-book-mazes-puzzles',
    description: 'Fun-filled activity book with 100 mazes, puzzles, dot-to-dot, and coloring pages. Develops problem-solving skills and hand-eye coordination. Ages 4-8.',
    image: 'https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?w=400',
    category: 'stationery',
    subcategory: 'Art Supplies',
    ageGroup: '4-8',
    gender: 'unisex',
    prices: { amazon: 199, flipkart: 179, meesho: 149, snapdeal: 169, shopclues: 129 },
    originalPrice: 299,
    ourPrice: 129,
    rating: 4.6,
    reviewCount: 3210,
    inStock: true,
    isTrending: false,
    isNew: false,
    tags: ['activity', 'puzzle', 'maze', 'learning'],
  },
  // ===== NEW CATEGORY: OUTDOOR =====
  {
    id: 'p047',
    name: 'Kids Trampoline with Safety Net',
    slug: 'kids-trampoline-safety-net',
    description: '8-foot trampoline with fully enclosed safety net. Padded frame and spring cover. Maximum weight 100 kg. Easy assembly with included tools. Weather-resistant frame.',
    image: 'https://images.unsplash.com/photo-1578852612716-854e527abf2e?w=400',
    category: 'toys',
    subcategory: 'Outdoor Play',
    ageGroup: '3-12',
    gender: 'unisex',
    prices: { amazon: 8999, flipkart: 7999, meesho: 6999, tata_cliq: 9499, paytm_mall: 7499 },
    originalPrice: 12999,
    ourPrice: 6999,
    rating: 4.7,
    reviewCount: 1890,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['trampoline', 'outdoor', 'play', 'exercise'],
  },
  {
    id: 'p048',
    name: 'Kids Bicycle - 16 inch with Training Wheels',
    slug: 'kids-bicycle-16-inch-training-wheels',
    description: '16-inch kids bicycle with removable training wheels. Steel frame with chain guard for safety. Coaster brake and front caliper brake. Adjustable seat and handlebar.',
    image: 'https://images.unsplash.com/photo-1574920162048-3a5bd6f0adae?w=400',
    category: 'toys',
    subcategory: 'Outdoor Play',
    ageGroup: '4-8',
    gender: 'unisex',
    prices: { amazon: 4999, flipkart: 4499, meesho: 3999, tata_cliq: 5299, snapdeal: 4299 },
    originalPrice: 6999,
    ourPrice: 3999,
    rating: 4.6,
    reviewCount: 2678,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['bicycle', 'cycle', 'outdoor', 'exercise'],
  },
  {
    id: 'p049',
    name: 'Scooter - Foldable with LED Wheels',
    slug: 'scooter-foldable-led-wheels',
    description: 'Foldable kids scooter with light-up LED wheels. Adjustable handlebar height (3 positions). Wide anti-slip deck and rear brake. Smooth PU wheels for a quiet ride.',
    image: 'https://images.unsplash.com/photo-1605798621301-0b650c7e1c9f?w=400',
    category: 'toys',
    subcategory: 'Outdoor Play',
    ageGroup: '3-10',
    gender: 'unisex',
    prices: { amazon: 1999, flipkart: 1799, meesho: 1499, myntra: 2199, ajio: 1699 },
    originalPrice: 2999,
    ourPrice: 1499,
    rating: 4.5,
    reviewCount: 3456,
    inStock: true,
    isTrending: true,
    isNew: true,
    tags: ['scooter', 'led', 'foldable', 'outdoor'],
  },
  {
    id: 'p050',
    name: 'Kids Bowling Set - 10 Pins',
    slug: 'kids-bowling-set-10-pins',
    description: 'Colorful 10-pin bowling set with 2 lightweight balls. Soft plastic pins are easy to knock down and set up. Develops hand-eye coordination. Indoor and outdoor use. Includes carry bag.',
    image: 'https://images.unsplash.com/photo-1575467678944-03e15b9fc8cb?w=400',
    category: 'toys',
    subcategory: 'Outdoor Play',
    ageGroup: '2-8',
    gender: 'unisex',
    prices: { amazon: 499, flipkart: 449, meesho: 399, snapdeal: 429, shopclues: 349 },
    originalPrice: 799,
    ourPrice: 349,
    rating: 4.4,
    reviewCount: 1678,
    inStock: true,
    isTrending: false,
    isNew: true,
    tags: ['bowling', 'outdoor', 'game', 'active'],
  },
];

export const blogPosts = [
  {
    id: 'b001',
    title: 'Top 10 Educational Toys for Kids Under 5 in 2026',
    slug: 'top-10-educational-toys-kids-under-5-2026',
    excerpt: 'Discover the best educational toys that combine fun with learning for your little ones. Our expert picks for developing minds aged 0-5 years.',
    content: `# Top 10 Educational Toys for Kids Under 5 in 2026

## Why Educational Toys Matter

In today's fast-paced digital world, finding the right toys that both entertain and educate your children is more important than ever. Educational toys play a crucial role in child development, helping to build cognitive skills, fine motor abilities, and social-emotional learning.

## Our Top 10 Picks

### 1. Montessori Wooden Block Set
The timeless appeal of wooden blocks continues to captivate young minds. Our Montessori-inspired set includes 100 pieces in rainbow colors, encouraging creativity and spatial awareness.

### 2. Interactive Sound Puzzle
These puzzles combine visual learning with auditory feedback, helping children associate images with sounds while developing problem-solving skills.

### 3. Shape Sorter Cube
A classic for good reason! Modern shape sorters come with additional challenges like color matching and number recognition.

### 4. Sensory Play Mats
Textured play mats stimulate tactile exploration and can keep babies engaged for hours.

### 5. Musical Instrument Set
Introduce your child to the world of music with child-safe instruments that develop rhythm and auditory skills.

### 6. Counting Bears Set
These colorful bears make learning numbers fun and intuitive through hands-on play.

### 7. Puzzle Sets (Progressive Difficulty)
Start with 4-piece puzzles and gradually increase complexity as your child's skills grow.

### 8. Magnetic Building Tiles
These versatile tiles allow children to build 2D and 3D structures while learning about magnetism and geometry.

### 9. Art Easel with Supplies
Encourage creativity with a dedicated art space that includes washable paints, chalk, and markers.

### 10. Nature Exploration Kit
Foster a love for science and nature with magnifying glasses, bug catchers, and plant identification cards.

## Price Comparison

We've compared prices across Amazon, Flipkart, Meesho, and more to help you find the best deals on these educational toys. [Check our comparison section](/compare) for the latest prices.

## Conclusion

Investing in educational toys is investing in your child's future. The right toys can spark curiosity, build confidence, and create lasting learning experiences.`,
    image: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=800',
    author: 'Priya Sharma',
    date: '2026-05-15',
    category: 'Educational Toys',
    tags: ['educational toys', 'child development', 'learning', 'toddler'],
    readTime: '8 min',
  },
  {
    id: 'b002',
    title: 'The Ultimate Guide to Kids Winter Wear: What to Buy & Where',
    slug: 'ultimate-guide-kids-winter-wear-2026',
    excerpt: 'Complete guide to keeping your little ones warm and stylish this winter. From materials to brands, we cover everything you need to know.',
    content: `# The Ultimate Guide to Kids Winter Wear

## Understanding Winter Wear Needs

Winter is here, and it's time to make sure your little ones stay warm, comfortable, and looking adorable. This comprehensive guide covers everything from materials to layering techniques.

## Types of Winter Wear

### Base Layers
The foundation of any winter outfit. Look for thermals made from bamboo or merino wool that wick moisture away from the skin.

### Mid Layers
Fleece jackets, hoodies, and sweater provide insulation. Our Space Explorer Hoodie is a fan favorite!

### Outer Layers
Waterproof and windproof jackets are essential for rainy or snowy days. Look for features like detachable hoods and reflective strips.

### Accessories
Don't forget beanies, gloves, scarves, and ear muffs. These small items make a big difference in keeping your child warm.

## Material Guide

- **Cotton**: Great for mild winters, breathable but not waterproof
- **Wool**: Excellent insulator, even when wet
- **Fleece**: Lightweight, quick-drying, and warm
- **Down**: Lightest warmth-to-weight ratio but loses insulation when wet
- **Synthetic Fill**: Good alternative to down, maintains warmth when wet

## Budget-Friendly Options

We've scoured the market to find the best winter wear at every price point. Our price comparison tool shows you where to get the best deals.`,
    image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=800',
    author: 'Amit Patel',
    date: '2026-05-10',
    category: 'Fashion',
    tags: ['winter wear', 'kids fashion', 'shopping guide', 'clothing'],
    readTime: '10 min',
  },
  {
    id: 'b003',
    title: 'Best Baby Products Every New Parent Needs in 2026',
    slug: 'best-baby-products-new-parents-2026',
    excerpt: 'Essential baby products curated by experienced parents. From diapers to nursery furniture, find everything you need for your little one.',
    content: `# Best Baby Products Every New Parent Needs

## Congratulations New Parent!

Welcome to the wonderful world of parenting! With so many baby products on the market, it can be overwhelming to know what you actually need. We've consulted with pediatricians and experienced parents to create this essential checklist.

## The Essentials

### Diapering
- Premium Diapers (stock up!)
- Changing pad with covers
- Diaper cream
- Wipes warmer (optional but nice)

### Feeding
- Bottles (start with 4-6)
- Breast pump (if breastfeeding)
- High chair
- Burp cloths (you'll need dozens!)

### Sleeping
- Crib or bassinet
- Firm mattress
- Fitted sheets (at least 3)
- Swaddle blankets
- Baby monitor

### Bathing
- Baby bathtub
- Soft hooded towels
- Baby-safe wash and shampoo
- Bath thermometer

## Budget Breakdown

We've compared prices across major retailers so you can plan your baby budget effectively.`,
    image: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=800',
    author: 'Neha Gupta',
    date: '2026-05-05',
    category: 'Baby Products',
    tags: ['baby', 'new parent', 'essentials', 'baby products'],
    readTime: '12 min',
  },
  {
    id: 'b004',
    title: 'How to Choose the Perfect School Bag for Your Child',
    slug: 'how-to-choose-perfect-school-bag',
    excerpt: 'A comprehensive guide to selecting the right school backpack for your child. Ergonomics, durability, and style - we cover it all.',
    content: `# How to Choose the Perfect School Bag for Your Child

## Why the Right School Bag Matters

A good school bag is essential for your child's comfort and health. The wrong bag can cause back pain, poor posture, and make school feel like a chore. Here's everything you need to know about choosing the perfect backpack.

## Key Factors to Consider

### Weight Distribution
The ideal school bag should distribute weight evenly across both shoulders. Look for padded, adjustable straps. The bag should never weigh more than 10-15% of your child's body weight.

### Size and Fit
The bag should sit 2 inches above the waist. It should be proportional to your child's torso length, not hanging down past their hips.

### Compartments
Multiple compartments help distribute weight and keep items organized. Look for a padded laptop/tablet pocket if needed.

### Durability
Reinforced stitching, quality zippers, and water-resistant material are must-haves for a bag that lasts the school year.

### Fun Factor
Let your child choose a design they love - unicorns, dinosaurs, superheroes, or space themes. A bag they're excited about makes them want to use it properly!

## Our Top Picks

- **Best Overall**: Kids Backpack - Unicorn (padded, lightweight, and adorable!)
- **Best for Boys**: Space Explorer Backpack with glow-in-the-dark details
- **Best Budget**: Dinosaur Print School Bag - durable and affordable
- **Best with Lunch Bag**: Complete school set with matching lunch bag

## Conclusion

Take your child with you when shopping for a school bag. Let them try it on with some weight inside. The right bag makes a world of difference in their daily comfort and posture.`,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
    author: 'Priya Sharma',
    date: '2026-04-28',
    category: 'Parenting Tips',
    tags: ['school bag', 'backpack', 'school', 'parenting tips'],
    readTime: '7 min',
  },
  {
    id: 'b005',
    title: 'Screen Time vs Play Time: Finding the Right Balance for Kids',
    slug: 'screen-time-vs-play-time-balance',
    excerpt: 'Expert advice on managing screen time and encouraging active play for healthy child development in the digital age.',
    content: `# Screen Time vs Play Time: Finding the Right Balance

## The Digital Dilemma

Every parent today faces the challenge of managing their child's screen time. With tablets, smartphones, and TVs competing for attention, how do we ensure kids get enough active, imaginative play?

## Recommended Screen Time Guidelines

- **Ages 0-2**: No screen time (except video calls)
- **Ages 2-5**: Maximum 1 hour per day of high-quality content
- **Ages 6-12**: Maximum 2 hours per day, with breaks every 30 minutes

## The Benefits of Active Play

Physical play isn't just fun - it's crucial for development:
- Builds gross and fine motor skills
- Develops social skills and cooperation
- Encourages creativity and problem-solving
- Improves attention span and academic performance
- Supports emotional regulation

## Tips for Reducing Screen Time

1. **Set Clear Rules**: Establish screen-free zones (dining table, bedrooms) and screen-free times (meal times, 1 hour before bed)
2. **Offer Engaging Alternatives**: Keep art supplies, building blocks, board games, and outdoor toys accessible
3. **Play Together**: Join your child in their play - it's more engaging and builds bonds
4. **Be a Role Model**: Put your own phone away during family time
5. **Use Screen Time as a Tool**: Educational apps and shows can be valuable when chosen carefully

## Best Toys for Active, Screen-Free Play

- **Montessori Wooden Block Set** - Endless creative construction
- **Board Game - Animal Adventure** - Cooperative family fun
- **Kids Bowling Set** - Active indoor/outdoor game
- **Scooter with LED Wheels** - Outdoor exercise and fun

## Conclusion

Balance is key. Screens aren't inherently bad, but they should complement rather than replace active play, social interaction, and creative exploration.`,
    image: 'https://images.unsplash.com/photo-1503457574462-bd270a8e8b82?w=800',
    author: 'Neha Gupta',
    date: '2026-04-20',
    category: 'Parenting Tips',
    tags: ['screen time', 'play', 'parenting', 'child development'],
    readTime: '9 min',
  },
  {
    id: 'b006',
    title: 'Complete Guide to Kids Birthday Party Planning on a Budget',
    slug: 'kids-birthday-party-planning-budget',
    excerpt: 'Plan an unforgettable birthday party for your child without breaking the bank. Tips, themes, and budget-friendly ideas.',
    content: `# Complete Guide to Kids Birthday Party Planning on a Budget

## Party Planning Without the Stress

Your child's birthday is special, but it doesn't have to cost a fortune. With smart planning and creativity, you can throw an amazing party that your child and their friends will remember forever.

## Budget Breakdown

### Venue: Free or Low Cost
- Your home or backyard
- Local park or community center
- Ask friends with larger spaces

### Decorations
- DIY with craft supplies from our Art Set
- Reusable banners and bunting
- Balloon arches (inexpensive and impressive)

### Food: Keep It Simple
- Pizza is always a hit with kids
- DIY snack stations (popcorn, fruit skewers)
- Cupcake decorating activity (double as activity + dessert)

### Entertainment
- **Budget-friendly**: Pass the parcel, musical chairs, treasure hunt
- **Toy-based**: Set up our Kids Bowling Set or Board Game station
- **Creative**: Art corner with our 150-Piece Art Set

## Best Party Themes

### Unicorn Princess
- Decorations in pink, purple, and gold
- Unicorn-themed plates and cups
- DIY crown-making station
- Our Fairy Princess Dress makes the perfect party outfit!

### Dinosaur Adventure
- Green and brown color scheme
- Dinosaur egg hunt
- Fossil digging activity
- Dinosaur-themed T-shirts for the birthday child

### Space Explorer
- Glow-in-the-dark stars and planets
- Astronaut training obstacle course
- Rocket ship craft station
- Our Space Explorer Hoodie is perfect for this theme

## Party Favor Ideas (Under ₹100 Each)

- Kawaii Eraser Collection - split into individual sets
- Sparkly Hair Clips for girls
- Mini activity books
- Custom pencils from our Dinosaur Pencil Set

## Conclusion

The best parties aren't about how much you spend - they're about the memories you create. Focus on activities that engage the kids, and you'll have a successful, budget-friendly celebration!`,
    image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=800',
    author: 'Amit Patel',
    date: '2026-04-12',
    category: 'Parenting Tips',
    tags: ['birthday', 'party', 'budget', 'planning'],
    readTime: '11 min',
  },
  {
    id: 'b007',
    title: 'The Best Diwali Gifts for Kids: 2026 Shopping Guide',
    slug: 'best-diwali-gifts-kids-2026',
    excerpt: 'Find the perfect Diwali gifts for children with our comprehensive shopping guide. Traditional to trendy, we have ideas for every budget.',
    content: `# The Best Diwali Gifts for Kids: 2026 Shopping Guide

## Festival of Lights, Festival of Gifts

Diwali is a time for family, celebration, and gift-giving. Finding the perfect gift for the little ones in your life can be challenging, but we've curated the best options across every budget and interest.

## Gift Ideas by Age

### Newborn to 2 Years
- **Silicone Baby Feeding Set** - Practical and adorable
- **Baby Gift Hamper - Essentials** - The perfect gift set
- **Soft Plush Teddy Bear** - A cuddly companion
- **My First ABC Board Book** - Early learning fun

### Ages 3-5
- **Montessori Wooden Block Set** - Creative and educational
- **Unicorn Night Light Projector** - Magical bedtime companion
- **Kids Bowling Set** - Active indoor fun
- **Art Set - 150 Piece** - Unleash creativity

### Ages 6-8
- **Kids Coding Robot** - STEM learning through play
- **Kids Smartwatch** - Tech-savvy and fun
- **Board Game - Animal Adventure** - Family game night
- **Scooter with LED Wheels** - Outdoor adventure

### Ages 9-12
- **Kids Bicycle 16-inch** - Freedom and exercise
- **STEM Science Kit** - Hands-on learning
- **Kids Trampoline** - Active outdoor fun
- **Custom Print-on-Demand T-Shirt** - Personalized and unique

## Traditional Diwali Gifts

- **Kurta Pajama Set** - Beautiful ethnic wear for celebrations
- **Sparkly Hair Clip Set** - Perfect for festive hairstyles
- **Kids Jewelry Set** - Special occasion accessories

## Budget-Friendly Options (Under ₹500)

- Kawaii Eraser Collection (₹199)
- Kids Wallet - Unicorn Design (₹199)
- Pencil Set - Dinosaur Design (₹129)
- Sparkly Hair Clip Set (₹179)
- Rainbow Sandals with Flowers (₹349)

## Conclusion

The best Diwali gift comes from understanding what the child loves. Whether it's educational toys, stylish clothing, or fun accessories, Kiddo Kount has the perfect gift at the best price.`,
    image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988f7?w=800',
    author: 'Priya Sharma',
    date: '2026-04-05',
    category: 'Shopping Guides',
    tags: ['diwali', 'gifts', 'festival', 'shopping guide'],
    readTime: '10 min',
  },
  {
    id: 'b008',
    title: 'Print-on-Demand for Kids: Create Unique Personalized Products',
    slug: 'print-on-demand-kids-personalized-products',
    excerpt: 'Discover the world of print-on-demand for children. Create custom t-shirts, mugs, caps, and bags with your child\'s favorite designs.',
    content: `# Print-on-Demand for Kids: Create Unique Personalized Products

## What is Print-on-Demand?

Print-on-Demand (POD) is a service where products are printed only when someone orders them. This means every item is made fresh just for you, with your choice of design, colors, and text. For kids, POD opens up a world of creative possibilities!

## Why Choose Print-on-Demand for Kids?

### Uniqueness
Your child gets a one-of-a-kind product that no one else has. Imagine a t-shirt with their name and favorite animals, or a mug with a message from grandma!

### Quality Control
Each item is inspected before shipping, ensuring the print is perfect and the product is high quality.

### No Inventory Worries
Since items are made to order, there's no minimum quantity. You can order just one custom t-shirt or a set of four personalized mugs.

### Perfect for Gifts
Personalized gifts show extra thought and care. They make birthdays, festivals, and special occasions even more memorable.

## What Can You Create?

### Custom T-Shirts
Choose from 12 colors, add your child's name or a fun message, and pick from our cute templates. 100% organic cotton, available in sizes 2Y to 12Y.

### Personalized Mugs
Create a special mug with your child's artwork, name, or a sweet message. Microwave and dishwasher safe.

### Custom Caps
Adjustable baseball caps with embroidered names or initials. Available in 5 colors.

### Custom Tote Bags
Perfect for school books, library trips, or shopping. Eco-friendly canvas with your design.

## Design Tips for Best Results

1. **Keep it Simple**: Short names and simple designs look best on prints
2. **High Contrast**: Light text on dark backgrounds (and vice versa) creates the best visibility
3. **Use Emojis**: Kids love emojis! Add a few for extra personality
4. **Consider the Product**: A design that works on a t-shirt might need adjustment for a mug

## Popular Personalization Ideas

- "World's Best [Role]" - Big Brother, Little Sister, Grandchild
- Initials or monograms
- Favorite animal or character designs
- Family inside jokes
- First day of school themed designs

## Conclusion

Print-on-Demand lets you create truly special items that your child will cherish. Whether it's a custom t-shirt for their birthday or a personalized mug for grandparents, the possibilities are endless!`,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800',
    author: 'Amit Patel',
    date: '2026-03-28',
    category: 'Print-on-Demand',
    tags: ['print on demand', 'personalized', 'custom', 'gifts'],
    readTime: '8 min',
  },
];

export const podProducts = [
  {
    id: 'pod001',
    name: 'Kiddo Kount Custom T-Shirt',
    slug: 'kiddo-kount-custom-t-shirt',
    description: 'Design your own t-shirt! Choose from our cute templates or upload your own design. 100% organic cotton, available in 12 colors.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    basePrice: 399,
    options: ['Size: 2Y-12Y', '12 Colors', 'Front/Back Print'],
    category: 'custom-shirts',
  },
  {
    id: 'pod002',
    name: 'Kiddo Kount Personalized Mug',
    slug: 'kiddo-kount-personalized-mug',
    description: 'Create a special mug with your child\'s name and favorite design. Microwave and dishwasher safe ceramic mug.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400',
    basePrice: 299,
    options: ['Name Personalization', 'Choose Design', '11oz / 15oz'],
    category: 'custom-mugs',
  },
  {
    id: 'pod003',
    name: 'Kiddo Kount Custom Cap',
    slug: 'kiddo-kount-custom-cap',
    description: 'Adjustable baseball cap with custom embroidery. Perfect for sun protection with a personal touch.',
    image: 'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?w=400',
    basePrice: 349,
    options: ['Front Embroidery', 'Side Text', '5 Colors'],
    category: 'custom-caps',
  },
  {
    id: 'pod004',
    name: 'Kiddo Kount Tote Bag',
    slug: 'kiddo-kount-tote-bag',
    description: 'Eco-friendly canvas tote bag with custom print. Perfect for school, library, or shopping trips.',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400',
    basePrice: 449,
    options: ['Custom Print', 'Handle Length: Short/Long', '3 Sizes'],
    category: 'custom-bags',
  },
  {
    id: 'pod005',
    name: 'Kiddo Kount Custom Puzzle',
    slug: 'kiddo-kount-custom-puzzle',
    description: 'Turn your child\'s artwork or photo into a custom jigsaw puzzle! Choose from 12, 24, or 48 pieces. High-quality print on sturdy board.',
    image: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400',
    basePrice: 499,
    options: ['12/24/48 Pieces', 'Photo or Artwork', 'Premium Gift Box'],
    category: 'custom-puzzles',
  },
  {
    id: 'pod006',
    name: 'Kiddo Kount Personalized Notebook',
    slug: 'kiddo-kount-personalized-notebook',
    description: 'Custom notebook with your child\'s name on the cover. Lined pages inside. Perfect for school, journaling, or doodling.',
    image: 'https://images.unsplash.com/photo-1531346680769-a1e79e0fb1cf?w=400',
    basePrice: 249,
    options: ['Name on Cover', 'Choose Color', 'Lined/Blank Pages'],
    category: 'custom-notebooks',
  },
];
