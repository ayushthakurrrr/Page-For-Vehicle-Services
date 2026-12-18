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
    { label: 'Cost Estimator', href: '#cost-estimator' },
    { label: 'Specials', href: '#specials' },
    { label: 'Reviews', href: '#reviews' },
  ];

  const handleMobileNav = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar (scrolls naturally so sticky height stays compact on mobile) */}
      <div className="border-b border-slate-800 bg-[#0F172A] text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1.5 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <Clock className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
              <span>{SHOP_INFO.hoursSummary}</span>
            </span>
            <a
              href={SHOP_INFO.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 text-slate-300 transition-colors hover:text-white md:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
              <span>{SHOP_INFO.addressLine}</span>
            </a>
          </div>

          <a
            href={SHOP_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-semibold text-white tabular-nums transition-colors hover:text-red-400 whitespace-nowrap shrink-0"
          >
            <Phone className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
            <span>{SHOP_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Sticky 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-8 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            className="font-display text-base font-extrabold tracking-tight text-[#0F172A] truncate focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] sm:text-xl sm:whitespace-nowrap sm:shrink-0"
          >
            {SHOP_INFO.name}
          </a>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm font-medium text-slate-700 lg:gap-7 md:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-1 transition-colors duration-150 hover:text-[#0F172A] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0 sm:gap-3">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-md bg-[#DC2626] px-3 py-1.5 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0 sm:min-h-[40px] sm:px-4 sm:py-2 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              Book Service
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-md border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleMobileNav}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-slate-800 hover:bg-slate-50"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 border-t border-slate-200 pt-3 text-xs text-slate-600">
                <p className="font-medium text-slate-900">{SHOP_INFO.addressLine}</p>
                <a
                  href={SHOP_INFO.phoneHref}
                  className="mt-1 inline-block font-semibold text-[#DC2626] tabular-nums"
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
