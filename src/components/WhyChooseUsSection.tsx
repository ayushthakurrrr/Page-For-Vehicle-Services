import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Smartphone, ShieldCheck } from 'lucide-react';
import { SAMPLE_DVI_ITEMS, SHOP_INFO, TRUST_PILLARS } from '../data/shopData';
import { ShopImage } from './ShopImage';

interface WhyChooseUsSectionProps {
  onScheduleClick: () => void;
}

export function WhyChooseUsSection({ onScheduleClick }: WhyChooseUsSectionProps) {
  const [showDviSample, setShowDviSample] = useState(false);

  return (
    <section id="why-us" className="border-b border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Photo + Interactive Digital Inspection Preview */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-5">
            <div className="relative flex-1 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 min-h-[320px]">
              <ShopImage
                src="/src/assets/images/dvi_inspection_tech_1797587298912.jpg"
                alt="ASE Master Technician inspecting front suspension and recording measurements on a Digital Vehicle Inspection tablet"
                className="h-full w-full object-cover"
                fallbackTitle="ASE Master Technician & Digital Inspection"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <div className="flex items-center gap-2 text-xs font-semibold text-red-400">
                  <Smartphone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Texted Directly to Your Phone</span>
                </div>
                <p className="mt-1.5 font-display text-xl font-bold tracking-tight">
                  See What Your Technician Sees
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  Every service includes high-resolution undercar photos and exact millimeter brake and tire readings.
                </p>
              </div>
            </div>

            {/* Interactive DVI Sample Toggle */}
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-display text-sm font-bold text-[#0F172A]">
                    Sample Digital Inspection Report
                  </p>
                  <p className="text-xs text-slate-600">
                    2019 Honda CR-V · 62,400 miles
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDviSample((prev) => !prev)}
                  className="min-h-[38px] cursor-pointer rounded-md border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-slate-400 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                >
                  {showDviSample ? 'Hide Sample Report' : 'Preview Text Report'}
                </button>
              </div>

              {showDviSample && (
                <div className="mt-4 space-y-2.5 border-t border-slate-200 pt-4">
                  {SAMPLE_DVI_ITEMS.map((item) => {
                    const isPass = item.status === 'Pass';
                    return (
                      <div
                        key={item.component}
                        className="rounded-lg border border-slate-200 bg-white p-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#0F172A]">
                            {item.component}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${
                              isPass ? 'text-emerald-700' : 'text-amber-700'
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
                        <p className="mt-1 text-xs text-slate-600">{item.note}</p>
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
              <p className="text-sm font-semibold text-[#DC2626]">
                Why {SHOP_INFO.city} Drivers Trust {SHOP_INFO.shortName}
              </p>
              <h2
                className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Dealership-Level Expertise Without the Dealership Runaround
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                We built our {SHOP_INFO.corridorName} shop around one rule: treat every neighbor’s car like our own family drives it. That means transparent diagnostics, written estimates, and repairs that last.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {TRUST_PILLARS.map((pillar) => (
                  <div
                    key={pillar.number}
                    className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6"
                  >
                    <span className="font-mono text-xs font-semibold text-[#DC2626] tabular-nums">
                      {pillar.number}.
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Warranty & Loaner Car Callout Strip */}
            <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-red-400" aria-hidden="true" />
                <div>
                  <p className="font-display text-base font-bold tabular-nums">
                    Protected by Our {SHOP_INFO.warranty}
                  </p>
                  <p className="mt-1 text-sm text-slate-300">
                    Plus complimentary loaner vehicles and local shuttle rides across {SHOP_INFO.shuttleCoverage}.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onScheduleClick}
                className="min-h-[42px] cursor-pointer rounded-md bg-[#DC2626] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Book With Confidence
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
