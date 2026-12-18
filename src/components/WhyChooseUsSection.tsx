import { useState } from 'react';
import { AlertTriangle, CheckCircle2, ShieldCheck, Smartphone } from 'lucide-react';
import { SAMPLE_DVI_ITEMS, SHOP_INFO, TRUST_PILLARS } from '../data/shopData';
import { ShopImage } from './ShopImage';

interface WhyChooseUsSectionProps {
  onScheduleClick: () => void;
}

export function WhyChooseUsSection({ onScheduleClick }: WhyChooseUsSectionProps) {
  const [showDviSample, setShowDviSample] = useState(false);

  return (
    <section id="why-us" className="concrete-surface py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Photo + Interactive Digital Inspection Clipboard */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="road-card relative min-h-[340px] flex-1 overflow-hidden rounded-md bg-[#111315]">
              <ShopImage
                src="/src/assets/images/dvi_inspection_tech_1797587298912.jpg"
                alt="ASE Master Technician inspecting front suspension and recording measurements on a Digital Vehicle Inspection tablet"
                className="h-full w-full object-cover"
                fallbackTitle="ASE Master Technician & Digital Inspection"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111315]/95 via-[#111315]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#F5B700] uppercase">
                  <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Texted Directly to Your Phone</span>
                </div>
                <p className="mt-1.5 font-display text-3xl font-black tracking-tight text-white uppercase leading-none">
                  See What Your Technician Sees
                </p>
                <p className="mt-2 text-sm text-stone-200">
                  Every service includes clear undercar photos and exact millimeter brake and tire readings.
                </p>
              </div>
            </div>

            {/* Tactile Garage Clipboard Sample Report */}
            <div className="road-card rounded-md bg-[#FCFBF8] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-black tracking-tight text-[#111315] uppercase leading-tight">
                    Sample Digital Inspection
                  </p>
                  <p className="font-mono text-xs text-stone-600 tabular-nums">
                    2019 Honda CR-V · 62,400 miles
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDviSample((prev) => !prev)}
                  className="btn-highway min-h-[40px] cursor-pointer rounded-sm bg-[#F5B700] px-4 py-1.5 font-display text-base font-extrabold tracking-wide text-[#111315] uppercase hover:bg-[#e5ab00] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                >
                  {showDviSample ? 'Hide Report' : 'Preview Report'}
                </button>
              </div>

              {showDviSample && (
                <div className="mt-4 space-y-2.5 border-t-2 border-dashed border-stone-300 pt-4">
                  {SAMPLE_DVI_ITEMS.map((item) => {
                    const isPass = item.status === 'Pass';
                    return (
                      <div
                        key={item.component}
                        className="rounded-sm border-2 border-[#111315] bg-white p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#111315]">
                            {item.component}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums ${
                              isPass ? 'text-[#006B54]' : 'text-[#E1251B]'
                            }`}
                          >
                            {isPass ? (
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            ) : (
                              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            )}
                            <span>
                              {item.status} · {item.measurement}
                            </span>
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-stone-600">{item.note}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: 4 Trust Pillars */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs font-bold tracking-wider text-[#E1251B] uppercase">
                Why {SHOP_INFO.city} Drivers Trust {SHOP_INFO.shortName}
              </p>
              <h2
                className="mt-2 font-display text-4xl font-black tracking-tight text-[#111315] uppercase sm:text-5xl"
                style={{ textWrap: 'balance', lineHeight: 0.96 }}
              >
                Dealership-Level Expertise. Zero Dealership Runaround.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-stone-700">
                We built our {SHOP_INFO.corridorName} shop around one rule: treat every neighbor’s vehicle like our own family drives it. Transparent diagnostics, written estimates, and repairs built to go the distance.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {TRUST_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="road-card rounded-md bg-[#FCFBF8] p-6"
                  >
                    <span className="inline-block rounded-sm border-2 border-[#111315] bg-[#111315] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F5B700] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-black tracking-tight text-[#111315] uppercase leading-tight">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bold Signal-Red Warranty Banner */}
            <div className="road-card mt-8 flex flex-col items-start justify-between gap-5 rounded-md bg-[#E1251B] p-6 text-white sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-0.5 h-7 w-7 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <div>
                  <p className="font-display text-2xl font-black tracking-tight uppercase leading-tight tabular-nums">
                    Protected by Our {SHOP_INFO.warranty}
                  </p>
                  <p className="mt-1 text-sm text-red-50">
                    Plus complimentary loaner vehicles and local shuttle rides across {SHOP_INFO.shuttleCoverage}.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onScheduleClick}
                className="btn-highway min-h-[46px] cursor-pointer rounded-sm bg-[#F5B700] px-5 py-2.5 font-display text-lg font-black tracking-wide text-[#111315] uppercase hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
