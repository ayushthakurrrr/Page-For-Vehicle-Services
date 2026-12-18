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
  { id: 'all', label: 'All Services' },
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
    <section id="services" className="border-b border-slate-200 bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#DC2626]">
              Complete Mechanical &amp; Tire Care
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Full-Service Auto Repair Backed by Clear Pricing
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              From routine synthetic oil changes to complex engine diagnostics and four-wheel laser alignments, every service includes a complimentary digital photo inspection.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter services by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-slate-200 bg-[#F8FAFC] p-1 lg:self-end"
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
                  className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                    isSelected
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:bg-white hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 8-Card Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredServices.map((service) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors duration-150 hover:border-slate-300 hover:bg-white"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#0F172A]">
                      <Icon className="h-5 w-5 text-[#DC2626]" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-slate-500 tabular-nums">
                      Typical: {service.turnaround}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <span className="text-xs font-medium text-slate-500">
                    {service.highlights}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectQuote(service.title)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#DC2626] transition-colors duration-150 hover:text-[#B91C1C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                  >
                    <span>Get Quote</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Two-Column Shop Capabilities Photo Strip */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] sm:grid-cols-12">
            <div className="sm:col-span-5">
              <ShopImage
                src="/src/assets/images/tire_alignment_bay_1797587296650.jpg"
                alt={`Precision laser wheel alignment rack and tire station at ${SHOP_INFO.name}`}
                className="h-48 w-full object-cover sm:h-full"
                fallbackTitle="Laser Alignment & Tire Station"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:col-span-7">
              <div>
                <p className="text-xs font-semibold text-[#DC2626]">
                  Tires &amp; Precision Alignment
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                  Road-Force Balancing &amp; Laser Alignment
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Stocking Michelin, Continental, and Goodyear tires with complimentary flat repairs and rotations for the life of your tires.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectQuote('Tires & Wheel Alignment')}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-[#0F172A] underline-offset-4 hover:text-[#DC2626] hover:underline"
              >
                <span>Request tire &amp; alignment pricing</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] sm:grid-cols-12">
            <div className="sm:col-span-5">
              <ShopImage
                src="/src/assets/images/brake_rotor_service_1797587298379.jpg"
                alt="Technician torquing brake caliper assembly with calibrated wrench"
                className="h-48 w-full object-cover sm:h-full"
                fallbackTitle="Brake & Caliper Service"
              />
            </div>
            <div className="flex flex-col justify-between p-6 sm:col-span-7">
              <div>
                <p className="text-xs font-semibold text-[#DC2626]">
                  Brakes &amp; Undercarriage
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">
                  Rust-Resistant Rotors for {SHOP_INFO.stateName} Winters
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Road salt ruins untreated rotors. We install Geomet-coated rotors, ceramic pads, and torque every lug nut to factory specification.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectQuote('Brake Repair & Replacement')}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-semibold text-[#0F172A] underline-offset-4 hover:text-[#DC2626] hover:underline"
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
