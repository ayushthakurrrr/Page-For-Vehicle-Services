import { useState } from 'react';
import { Car } from 'lucide-react';
import { VEHICLE_MAKES, type VehicleOrigin } from '../data/shopData';

interface VehiclesSectionProps {
  onSelectMake: (makeName: string) => void;
}

const ORIGIN_TABS: { id: VehicleOrigin; label: string }[] = [
  { id: 'all', label: 'All Makes' },
  { id: 'domestic', label: 'Domestic' },
  { id: 'asian', label: 'Asian Imports' },
  { id: 'european', label: 'European' },
];

export function VehiclesSection({ onSelectMake }: VehiclesSectionProps) {
  const [selectedOrigin, setSelectedOrigin] = useState<VehicleOrigin>('all');

  const visibleMakes =
    selectedOrigin === 'all'
      ? VEHICLE_MAKES
      : VEHICLE_MAKES.filter((make) => make.origin === selectedOrigin);

  return (
    <section id="vehicles" className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#DC2626]">
              Domestic · Asian · European
            </p>
            <h2
              className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl"
              style={{ textWrap: 'balance' }}
            >
              Vehicles We Service Every Day
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Factory-grade diagnostic software, OEM replacement parts, and certified experience across trucks, SUVs, sedans, and hybrids.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter vehicle makes by origin"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-slate-200 bg-white p-1 lg:self-end"
          >
            {ORIGIN_TABS.map((tab) => {
              const active = selectedOrigin === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedOrigin(tab.id)}
                  className={`min-h-[38px] cursor-pointer rounded-md px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                    active
                      ? 'bg-[#0F172A] text-white'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {visibleMakes.map((make) => (
            <button
              key={make.name}
              type="button"
              onClick={() => onSelectMake(make.name)}
              className="group flex min-h-[76px] cursor-pointer flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 text-left transition-colors duration-150 hover:border-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#DC2626]">
                  {make.name}
                </span>
                <Car
                  className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#DC2626]"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-1.5 text-xs text-slate-500">
                {make.specialtyNote}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
