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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1A1D22] via-[#111315] to-[#0B0C0E] p-6 text-center text-white ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-sm border-2 border-[#F5B700] bg-[#1A1D22]">
          <Wrench className="h-6 w-6 text-[#F5B700]" aria-hidden="true" />
        </div>
        <p className="font-display text-lg font-extrabold tracking-wide text-white uppercase">
          {fallbackTitle}
        </p>
        <p className="mt-1 font-mono text-xs text-stone-400">{SHOP_INFO.cityState} Service Bay</p>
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
