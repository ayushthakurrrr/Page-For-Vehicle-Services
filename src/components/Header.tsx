import { useState } from 'react';
import { Clock, MapPin, Menu, Phone, X } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Vehicles', href: '#vehicles' },
    { label: 'Estimator', href: '#cost-estimator' },
    { label: 'Specials', href: '#specials' },
    { label: 'Reviews', href: '#reviews' },
  ];

  const handleMobileNav = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Highway Utility Strip */}
      <div className="border-b border-[#2A2F38] bg-[#0B0C0E] text-stone-300">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-tight text-stone-200 tabular-nums">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#F5B700]" aria-hidden="true" />
              <span>{SHOP_INFO.hoursSummary}</span>
            </span>
            <a
              href={SHOP_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 text-stone-300 transition-colors hover:text-[#F5B700] md:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#F5B700]" aria-hidden="true" />
              <span>{SHOP_INFO.addressLine}</span>
            </a>
          </div>

          <a
            href={SHOP_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#F5B700] tabular-nums transition-colors hover:text-white whitespace-nowrap shrink-0"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{SHOP_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Sticky 3-Zone Asphalt Navigation Bar */}
      <header className="sticky top-0 z-40 border-b-2 border-[#F5B700] bg-[#111315]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-5 sm:px-6 lg:gap-6 lg:px-8">
          {/* Zone 1: Single-line Display Wordmark */}
          <a
            href="#top"
            className="min-w-0 font-display text-xl font-black tracking-tight text-white uppercase truncate transition-colors hover:text-[#F5B700] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700] sm:text-2xl lg:text-[26px] lg:whitespace-nowrap lg:shrink-0"
          >
            {SHOP_INFO.name}
          </a>

          {/* Zone 2: Concise single-line nav links (shows from lg=1024px+ so mid-size viewports never overflow) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-5 text-sm font-semibold tracking-wide text-stone-200 uppercase lg:flex xl:gap-7"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 transition-colors duration-150 hover:text-[#F5B700] hover:underline hover:decoration-2 hover:underline-offset-6 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Tactile Primary Action + Mobile/Tablet Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
            <button
              type="button"
              onClick={onBookClick}
              className="btn-highway-dark inline-flex min-h-[40px] cursor-pointer items-center justify-center rounded-sm bg-[#E1251B] px-3.5 py-1.5 font-display text-base font-extrabold tracking-wide text-white uppercase hover:bg-[#C61E15] whitespace-nowrap shrink-0 sm:px-5 sm:text-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
            >
              Book Service
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-sm border-2 border-[#2C313B] bg-[#1A1D22] text-white transition-colors hover:border-[#F5B700] hover:text-[#F5B700] lg:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="border-t-2 border-[#2C313B] bg-[#111315] px-4 py-4 lg:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleMobileNav}
                  className="flex min-h-[46px] items-center rounded-sm px-3 font-display text-xl font-bold tracking-wide text-white uppercase transition-colors hover:bg-[#1A1D22] hover:text-[#F5B700]"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 border-t border-[#2C313B] pt-3 text-xs text-stone-300">
                <p className="font-semibold text-white">{SHOP_INFO.addressLine}</p>
                <a
                  href={SHOP_INFO.phoneHref}
                  className="mt-1.5 inline-block font-mono text-sm font-bold text-[#F5B700] tabular-nums"
                >
                  Call {SHOP_INFO.phoneDisplay}
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
