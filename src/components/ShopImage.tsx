import { useState } from 'react';
import { Wrench } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

interface ShopImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ShopImage({
  src,
  alt,
  className = '',
  fallbackTitle = SHOP_INFO.name,
}: ShopImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 p-6 text-center text-white ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/80">
          <Wrench className="h-6 w-6 text-red-500" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold tracking-tight text-slate-100">
          {fallbackTitle}
        </p>
        <p className="mt-1 text-xs text-slate-400">{SHOP_INFO.cityState} Service Bay</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
