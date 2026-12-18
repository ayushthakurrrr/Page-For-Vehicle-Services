import { useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  CircleDot,
  ClipboardCheck,
  Cog,
  Cpu,
  Disc,
  Droplets,
  Snowflake,
} from 'lucide-react';
import { SERVICES, SHOP_INFO, type ServiceCategory, type ServiceItem } from '../data/shopData';
import { ShopImage } from './ShopImage';

interface ServicesSectionProps {
  onSelectQuote: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['iconName'], typeof Droplets> = {
  Droplets,
  Disc,
  Cpu,
  CircleDot,
  Snowflake,
  Cog,
  BatteryCharging,
  ClipboardCheck,
};

const CATEGORY_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Bays' },
  { id: 'maintenance', label: 'Maintenance' },
  { id: 'mechanical', label: 'Diagnostics & Repair' },
  { id: 'tires', label: 'Brakes & Tires' },
];

export function ServicesSection({ onSelectQuote }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="concrete-surface py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Tactile Category Switcher */}
        <div className="flex flex-col justify-between gap-6 border-b-2 border-[#111315] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#E1251B] uppercase">
              Service Bays · Complete Mechanical &amp; Tire Care
            </p>
            <h2
              className="mt-2 font-display text-4xl font-black tracking-tight text-[#111315] uppercase sm:text-5xl"
              style={{ textWrap: 'balance', lineHeight: 0.98 }}
            >
              Full-Service Auto Repair Built for Every Mile
            </h2>
            <p className="mt-3 text-base leading-relaxed text-stone-700">
              From 45-minute synthetic oil changes to complex engine diagnostics and four-wheel laser alignments—every visit includes a digital photo inspection.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-sm border-2 border-[#111315] bg-[#FCFBF8] p-1.5 shadow-[4px_4px_0_#111315] lg:self-end"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[38px] cursor-pointer rounded-sm px-3.5 py-1.5 font-display text-base font-extrabold tracking-wide uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B] ${
                    isSelected
                      ? 'bg-[#111315] text-[#F5B700]'
                      : 'text-[#111315] hover:bg-[#F5B700]/30'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Card Tactile Bay Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            const bayNumber = String(index + 1).padStart(2, '0');
            return (
              <article
                key={service.id}
                className="road-card road-card-interactive flex flex-col justify-between rounded-md bg-[#FCFBF8] p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-sm border-2 border-[#111315] bg-[#F5B700] text-[#111315]">
                      <Icon className="h-6 w-6 stroke-[2.2]" aria-hidden="true" />
                    </div>
                    <div className="text-right leading-tight">
                      <span className="block font-mono text-xs font-bold text-[#E1251B] tabular-nums">
                        {bayNumber}.
                      </span>
                      <span className="block font-mono text-[11px] font-medium text-stone-600 tabular-nums">
                        {service.turnaround}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-black tracking-tight text-[#111315] uppercase leading-tight">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t-2 border-dashed border-stone-300 pt-4">
                  <span className="text-xs font-semibold text-stone-600">
                    {service.highlights}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectQuote(service.title)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 font-display text-base font-extrabold tracking-wide text-[#E1251B] uppercase transition-colors hover:text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E1251B]"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Two-Column Dramatic Shop Capability Posters */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="road-card grid grid-cols-1 items-stretch overflow-hidden rounded-md bg-[#111315] text-white sm:grid-cols-12">
            <div className="sm:col-span-5">
              <ShopImage
                src="/src/assets/images/tire_alignment_bay_1797587296650.jpg"
                alt={`Precision laser wheel alignment rack and tire station at ${SHOP_INFO.name}`}
                className="h-52 w-full object-cover sm:h-full"
                fallbackTitle="Laser Alignment & Tire Station"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:col-span-7">
              <div>
                <p className="font-mono text-xs font-bold text-[#F5B700] uppercase">
                  Tires &amp; Precision Alignment
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-black tracking-tight text-white uppercase leading-tight">
                  Road-Force Balancing &amp; Laser Alignment
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  Stocking Michelin, Continental, and Goodyear tires with complimentary flat repairs and rotations for the life of your set.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectQuote('Tires & Wheel Alignment')}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 self-start font-display text-lg font-extrabold tracking-wide text-[#F5B700] uppercase hover:text-white"
              >
                <span>Request tire &amp; alignment pricing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="road-card grid grid-cols-1 items-stretch overflow-hidden rounded-md bg-[#111315] text-white sm:grid-cols-12">
            <div className="sm:col-span-5">
              <ShopImage
                src="/src/assets/images/pit_bay_closeup_1797616052638.jpg"
                alt="Technician using calibrated red torque wrench on bronze alloy wheel and performance disc brake rotor"
                className="h-52 w-full object-cover sm:h-full"
                fallbackTitle="Brake & Wheel Torque Service"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:col-span-7">
              <div>
                <p className="font-mono text-xs font-bold text-[#E1251B] uppercase">
                  Brakes &amp; Torque Spec
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-black tracking-tight text-white uppercase leading-tight">
                  Rust-Resistant Rotors for {SHOP_INFO.stateName} Winters
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-stone-300">
                  Road salt ruins untreated rotors. We install Geomet-coated rotors, ceramic pads, and torque every lug nut to factory spec.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectQuote('Brake Repair & Replacement')}
                className="mt-5 inline-flex cursor-pointer items-center gap-2 self-start font-display text-lg font-extrabold tracking-wide text-[#F5B700] uppercase hover:text-white"
              >
                <span>Request a brake inspection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
