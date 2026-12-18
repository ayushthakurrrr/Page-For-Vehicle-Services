import { CalendarCheck, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

interface MobileBottomBarProps {
  onBookClick: () => void;
}

export function MobileBottomBar({ onBookClick }: MobileBottomBarProps) {
  return (
    <div
      role="region"
      aria-label="Quick mobile actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-1.5 backdrop-blur-sm md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={SHOP_INFO.phoneHref}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0F172A] bg-[#0F172A] px-3 py-2 text-sm font-semibold text-white transition-colors duration-150 active:bg-slate-800 whitespace-nowrap"
        >
          <Phone className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[#DC2626] px-3 py-2 text-sm font-semibold text-white transition-colors duration-150 active:bg-[#B91C1C] whitespace-nowrap"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Online</span>
        </button>
      </div>
    </div>
  );
}
