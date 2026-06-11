'use client';

import { products, blogPosts } from '@/data/products';

const siteUrl = (typeof process !== 'undefined' && process.env.NEXT_PUBLIC_SITE_URL) || 'https://kiddokount.com';

/**
 * BlogPosting JSON-LD for structured data on blog pages
 */
export function BlogPostJsonLd({ slug }: { slug: string }) {
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    datePublished: post.date,
    dateModified: post.date,
    publisher: {
      '@type': 'Organization',
      name: 'Kiddo Kount',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/images/logo.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteUrl}/blog/${post.slug}`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/**
 * Product JSON-LD for structured data on product pages
 */
export function ProductJsonLd({ slug }: { slug: string }) {
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;

  const offers = Object.entries(product.prices).map(([store, price]) => ({
    '@type': 'Offer',
    name: `${store} price`,
    price: price,
    priceCurrency: 'INR',
    availability: product.inStock
      ? 'https://schema.org/InStock'
      : 'https://schema.org/OutOfStock',
    seller: {
      '@type': 'Organization',
      name: store,
    },
  }));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.image,
    sku: product.id,
    brand: {
      '@type': 'Brand',
      name: 'Kiddo Kount',
    },
    offers: {
      '@type': 'AggregateOffer',
      lowPrice: product.ourPrice,
      highPrice: product.originalPrice,
      priceCurrency: 'INR',
      offerCount: offers.length,
      offers: offers,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: 5,
    },
    category: product.category,
    audience: {
      '@type': 'PeopleAudience',
      suggestedAge: {
        '@type': 'QuantitativeValue',
        minValue: parseInt(product.ageGroup.split('-')[0]),
        maxValue: parseInt(product.ageGroup.split('-')[1] || product.ageGroup.split('-')[0]),
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/**
 * FAQPage JSON-LD — dynamically generated from common parenting questions
 */
export function FAQPageJsonLd() {
  const faqItems = [
    {
      question: 'What is Kiddo Kount?',
      answer: 'Kiddo Kount is a price comparison marketplace for kids products. We compare prices across 10+ stores including Amazon, Flipkart, Meesho, Myntra, and more to help you find the best deals on clothing, toys, baby products, stationery, and accessories for children aged 0-12.',
    },
    {
      question: 'How does the price comparison work?',
      answer: 'We scan prices from major e-commerce platforms and display them side by side. Our team updates prices regularly to ensure accuracy. You can compare prices on our product pages and use our dedicated comparison tool.',
    },
    {
      question: 'Do you sell products directly?',
      answer: 'Kiddo Kount is primarily a price comparison platform. However, we do offer print-on-demand custom products like t-shirts, mugs, caps, and tote bags that you can personalize and order directly through us.',
    },
    {
      question: 'What age groups do you cover?',
      answer: 'We cover products for children aged 0-12 years, including newborns, toddlers, preschoolers, and school-age children.',
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'For print-on-demand orders, we accept all major credit/debit cards, UPI, net banking, and wallets through our secure payment gateway Razorpay.',
    },
    {
      question: 'How does the RAG Q&A system work?',
      answer: 'Our AI-powered Q&A system uses Retrieval-Augmented Generation to answer your questions about our products. It searches through our product database and blog content to provide accurate, helpful answers about product features, prices, availability, and more.',
    },
    {
      question: 'What is print-on-demand?',
      answer: 'Print-on-demand (POD) allows you to customize products like t-shirts, mugs, and caps with your own designs or text. Items are printed only when you order them, ensuring each product is made fresh just for you.',
    },
    {
      question: 'How can I track my order?',
      answer: 'For print-on-demand orders, you will receive a tracking link via email once your order is shipped. You can also check your order status in the Account section.',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

/**
 * BreadcrumbList JSON-LD
 */
export function BreadcrumbJsonLd({ items }: { items: { name: string; url: string }[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${siteUrl}${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
