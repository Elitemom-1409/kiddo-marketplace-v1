import { NextConfig } from 'next';

const nextConfig: NextConfig = {
  eslint: {
    // Don't fail the build on ESLint warnings (TypeScript still catches real errors)
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
    ],
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion'],
  },
  // Static export for Cloudflare Pages / any static host
  output: 'export',
  trailingSlash: true,
};

export default nextConfig;
