import { CalendarCheck, Phone, ShieldCheck } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';
import { ShopImage } from './ShopImage';

interface HeroProps {
  onScheduleClick: () => void;
}

export function Hero({ onScheduleClick }: HeroProps) {
  return (
    <section id="top" className="border-b border-slate-200 bg-[#F8FAFC]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <p className="text-sm font-semibold tracking-tight text-[#DC2626]">
                {SHOP_INFO.cityStateFull} · {SHOP_INFO.corridorName}
              </p>

              <h1
                className="mt-3 font-display font-extrabold tracking-tight text-[#0F172A]"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  lineHeight: 1.08,
                  textWrap: 'balance',
                }}
              >
                Honest, ASE-Certified Auto Repair in {SHOP_INFO.cityState}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Factory-level diagnostics, brake service, tires, and preventative maintenance done right the first time. Every qualifying repair is backed by our{' '}
                <span className="font-semibold text-[#0F172A] tabular-nums">
                  {SHOP_INFO.warranty}
                </span>
                —with photos sent to your phone before any work begins.
              </p>

              {/* Two Clear CTAs */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={onScheduleClick}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[#DC2626] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Schedule Appointment</span>
                </button>

                <a
                  href={SHOP_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-[#0F172A] transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                  <span>Call {SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Clean Unboxed Trust Strip */}
            <div className="mt-8 border-t border-slate-200 pt-5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-medium text-slate-800 tabular-nums">
                <span className="font-semibold text-[#0F172A]">
                  {SHOP_INFO.ratingScore}{' '}
                  <span className="text-amber-500" aria-label="stars">
                    ★
                  </span>{' '}
                  Google Rating ({SHOP_INFO.ratingCountDisplay} Reviews)
                </span>
                <span aria-hidden="true" className="text-slate-400">
                  •
                </span>
                <span>{SHOP_INFO.sameDayNote}</span>
                <span aria-hidden="true" className="text-slate-400">
                  •
                </span>
                <span>{SHOP_INFO.loanerNote}</span>
              </div>
            </div>
          </div>

          {/* Right Photographic Bay Showcase */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-slate-200 bg-slate-900 sm:min-h-[380px]">
              <ShopImage
                src="/src/assets/images/hero_service_bay_1797587299205.jpg"
                alt={`ASE-certified technician inspecting a modern SUV on a hydraulic lift inside ${SHOP_INFO.name} in ${SHOP_INFO.cityStateFull}`}
                className="h-full w-full object-cover object-right lg:h-full"
                fallbackTitle={`${SHOP_INFO.name} Service Bay`}
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/15 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 p-5 text-white">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
                  <span className="text-sm font-semibold tracking-tight tabular-nums">
                    {SHOP_INFO.warrantyFull}
                  </span>
                </div>
                <span className="text-xs font-medium text-slate-200 tabular-nums">
                  {SHOP_INFO.street} · {SHOP_INFO.city}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
