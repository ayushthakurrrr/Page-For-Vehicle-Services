import { CalendarCheck, Phone, ShieldCheck, Star, Wrench } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';
import { HighwayShield } from './HighwayShield';
import { HighwayTicker } from './HighwayTicker';
import { ShopImage } from './ShopImage';

interface HeroProps {
  onScheduleClick: () => void;
}

export function Hero({ onScheduleClick }: HeroProps) {
  return (
    <section id="top" className="relative bg-[#111315] text-white">
      {/* Full-Bleed Twilight Highway Garage Backdrop */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <ShopImage
            src="/src/assets/images/highway_hero_garage_1797616051783.jpg"
            alt={`Modern glowing auto repair garage beside a twilight highway at ${SHOP_INFO.name} in ${SHOP_INFO.cityStateFull}`}
            className="h-full w-full object-cover object-center"
            fallbackTitle={`${SHOP_INFO.name} Highway Garage`}
          />
          {/* Dramatic Multi-Stop Contrast Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#111315]/95 via-[#111315]/82 to-[#111315]/40"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#111315] via-transparent to-[#111315]/45"
          />
        </div>

        {/* Hero Foreground Container */}
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Bold Billboard Headline Column */}
            <div className="lg:col-span-8">
              {/* Highway Exit Location Signifier */}
              <div className="inline-flex items-center gap-3 rounded-sm border-2 border-white bg-[#006B54] px-3.5 py-2 text-white shadow-[4px_4px_0_#111315]">
                <HighwayShield label="161" className="h-7 w-7 shrink-0" />
                <div className="leading-tight">
                  <span className="block font-display text-sm font-extrabold tracking-wide uppercase">
                    {SHOP_INFO.cityStateFull}
                  </span>
                  <span className="block font-mono text-[11px] font-medium text-emerald-100">
                    {SHOP_INFO.corridorName}
                  </span>
                </div>
              </div>

              <h1
                className="mt-6 font-display font-black tracking-tight text-white uppercase"
                style={{
                  fontSize: 'clamp(3rem, 6.2vw, 5.4rem)',
                  lineHeight: 0.94,
                  textWrap: 'balance',
                  textShadow: '0 4px 24px rgba(0, 0, 0, 0.55)',
                }}
              >
                Honest,{' '}
                <span className="text-[#F5B700]">ASE-Certified</span> Auto Repair in{' '}
                {SHOP_INFO.cityState}
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
                Built like a pit crew, priced like a neighbor. Factory-level diagnostics, brake service, tires, and preventative maintenance backed by our{' '}
                <span className="font-bold text-[#F5B700] tabular-nums">
                  {SHOP_INFO.warranty}
                </span>
                —with digital inspection photos texted to your phone before any wrench turns.
              </p>

              {/* High-Contrast Tactile CTAs */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={onScheduleClick}
                  className="btn-highway-dark inline-flex min-h-[56px] cursor-pointer items-center justify-center gap-2.5 rounded-sm bg-[#E1251B] px-7 py-3.5 font-display text-xl font-black tracking-wide text-white uppercase hover:bg-[#C61E15] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
                >
                  <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Schedule Appointment</span>
                </button>

                <a
                  href={SHOP_INFO.phoneHref}
                  className="btn-highway-ghost inline-flex min-h-[56px] items-center justify-center gap-2.5 rounded-sm bg-[#111315]/75 px-7 py-3.5 font-mono text-base font-bold text-white backdrop-blur-xs whitespace-nowrap shrink-0 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
                >
                  <Phone className="h-5 w-5 shrink-0 text-[#F5B700]" aria-hidden="true" />
                  <span>Call {SHOP_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Framed Shop Spec Plaque (Highway Road-Sign Style) */}
            <div className="lg:col-span-4">
              <div className="overflow-hidden rounded-md border-2 border-[#F5B700] bg-[#111315]/92 shadow-[6px_6px_0_#F5B700] backdrop-blur-xs">
                <div className="flex items-center justify-between border-b-2 border-[#2C313B] bg-[#1A1D22] px-5 py-3">
                  <span className="font-display text-lg font-extrabold tracking-wide text-[#F5B700] uppercase">
                    Shop Standards
                  </span>
                  <Wrench className="h-4 w-4 text-[#F5B700]" aria-hidden="true" />
                </div>

                <div className="divide-y divide-[#2C313B] px-5">
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 shrink-0 fill-[#F5B700] text-[#F5B700]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-stone-200">
                        Google Rating
                      </span>
                    </div>
                    <span className="font-display text-2xl font-black text-white tabular-nums">
                      {SHOP_INFO.ratingScore}★ ({SHOP_INFO.ratingCountDisplay})
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="h-5 w-5 shrink-0 text-[#E1251B]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-stone-200">
                        Coverage
                      </span>
                    </div>
                    <span className="font-display text-xl font-extrabold text-[#F5B700] tabular-nums">
                      3 Yr / 36K Mi
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-4 text-center">
                    <div className="rounded-sm border border-[#2C313B] bg-[#1A1D22] px-3 py-2.5">
                      <span className="block font-display text-lg font-extrabold text-white uppercase">
                        {SHOP_INFO.sameDayNote}
                      </span>
                      <span className="block text-[11px] text-stone-400">
                        Most Repairs
                      </span>
                    </div>
                    <div className="rounded-sm border border-[#2C313B] bg-[#1A1D22] px-3 py-2.5">
                      <span className="block font-display text-lg font-extrabold text-white uppercase">
                        {SHOP_INFO.loanerNote}
                      </span>
                      <span className="block text-[11px] text-stone-400">
                        By Reservation
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrolling Highway Centerline Ticker */}
      <HighwayTicker />
    </section>
  );
}
