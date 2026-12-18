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
      className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-[#F5B700] bg-[#111315]/95 px-3 py-2 backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={SHOP_INFO.phoneHref}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border-2 border-[#F5B700] bg-[#1A1D22] px-3 py-2 font-display text-lg font-extrabold tracking-wide text-[#F5B700] uppercase transition-colors active:bg-[#F5B700] active:text-[#111315] whitespace-nowrap"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border-2 border-[#111315] bg-[#E1251B] px-3 py-2 font-display text-lg font-extrabold tracking-wide text-white uppercase shadow-[3px_3px_0_#F5B700] transition-colors active:bg-[#C61E15] whitespace-nowrap"
        >
          <CalendarCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Book Online</span>
        </button>
      </div>
    </div>
  );
}
