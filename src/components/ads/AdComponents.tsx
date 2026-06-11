'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { X, ExternalLink, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AdBanner } from '@/data/ads';

interface AdBannerProps {
  ad: AdBanner;
  onClose?: () => void;
  compact?: boolean;
}

// Track impressions/clicks in localStorage instead of API calls
function trackAd(adId: string, event: 'impression' | 'click') {
  try {
    const key = `kiddo_ad_${event}_${adId}`;
    const count = parseInt(localStorage.getItem(key) || '0', 10);
    localStorage.setItem(key, String(count + 1));
  } catch {
    // localStorage unavailable (SSR, private browsing, etc.)
  }
}

export function AdBannerCard({ ad, onClose, compact = false }: AdBannerProps) {
  const [dismissed, setDismissed] = useState(false);
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    trackAd(ad.id, 'impression');
  }, [ad.id]);

  if (dismissed) return null;

  const handleClick = () => {
    if (!clicked) {
      setClicked(true);
      trackAd(ad.id, 'click');
    }
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl transition-all hover:scale-[1.02]',
        'bg-gradient-to-r ' + ad.backgroundColor
      )}
    >
      <Link
        href={ad.link}
        onClick={handleClick}
        className={cn(
          'flex items-center gap-4',
          compact ? 'p-3' : 'p-6'
        )}
      >
        {ad.image && !compact && (
          <div className="hidden flex-shrink-0 sm:block">
            <img
              src={ad.image}
              alt={ad.title}
              className="h-20 w-20 rounded-lg object-cover shadow-md"
            />
          </div>
        )}
        <div className="flex-1">
          <h3 className={cn('font-semibold', ad.textColor, compact ? 'text-sm' : 'text-lg')}>
            {ad.title}
          </h3>
          <p className={cn('mt-1 opacity-90', ad.textColor, compact ? 'text-xs' : 'text-sm')}>
            {ad.description}
          </p>
          <div className={cn('mt-2 flex items-center gap-1 font-medium opacity-80', ad.textColor, compact ? 'text-xs' : 'text-sm')}>
            <span>Learn more</span>
            <ExternalLink className="h-3 w-3" />
          </div>
        </div>
      </Link>
      {onClose && (
        <button
          onClick={(e) => {
            e.preventDefault();
            setDismissed(true);
            onClose();
          }}
          className="absolute right-2 top-2 rounded-full bg-black/10 p-1 text-white/70 transition-colors hover:bg-black/20 hover:text-white"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  );
}

export function AdSidebar({ ads }: { ads: AdBanner[] }) {
  if (ads.length === 0) return null;

  return (
    <div className="space-y-4">
      <h3 className="font-display text-sm font-semibold text-gray-500 uppercase tracking-wider">
        Promotions
      </h3>
      {ads.map((ad) => (
        <AdBannerCard key={ad.id} ad={ad} compact />
      ))}
    </div>
  );
}

export function AdCarousel({ ads }: { ads: AdBanner[] }) {
  const [current, setCurrent] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const activeAds = ads.filter((a) => a.active);
  if (activeAds.length === 0 || dismissed) return null;

  const ad = activeAds[current];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % activeAds.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [activeAds.length]);

  return (
    <div className={cn('relative overflow-hidden rounded-2xl bg-gradient-to-r', ad.backgroundColor)}>
      <Link
        href={ad.link}
        className="flex items-center gap-6 p-6 sm:p-8"
      >
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-white/60">
            Featured
          </p>
          <h3 className={cn('mt-1 text-xl font-bold sm:text-2xl', ad.textColor)}>
            {ad.title}
          </h3>
          <p className={cn('mt-2 max-w-md text-sm leading-relaxed opacity-90', ad.textColor)}>
            {ad.description}
          </p>
          <div className={cn('mt-4 flex items-center gap-1 text-sm font-semibold', ad.textColor)}>
            <span>Shop Now</span>
            <ChevronRight className="h-4 w-4" />
          </div>
        </div>
        {ad.image && (
          <div className="hidden flex-shrink-0 sm:block">
            <img
              src={ad.image}
              alt={ad.title}
              className="h-28 w-28 rounded-xl object-cover shadow-lg ring-2 ring-white/20"
            />
          </div>
        )}
      </Link>
      {activeAds.length > 1 && (
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {activeAds.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={cn(
                'h-1.5 rounded-full transition-all',
                i === current ? 'w-6 bg-white' : 'w-1.5 bg-white/40'
              )}
            />
          ))}
        </div>
      )}
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-3 rounded-full bg-black/10 p-1 text-white/60 transition-colors hover:bg-black/20 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
