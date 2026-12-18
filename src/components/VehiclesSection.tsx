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
    <section id="vehicles" className="asphalt-surface text-white">
      <div className="road-centerline-bar" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b-2 border-[#2C313B] pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#F5B700] uppercase">
              Domestic · Asian · European
            </p>
            <h2
              className="mt-2 font-display text-4xl font-black tracking-tight text-white uppercase sm:text-5xl"
              style={{ textWrap: 'balance', lineHeight: 0.98 }}
            >
              Every Badge on the Road
            </h2>
            <p className="mt-3 text-base text-stone-300">
              Click any make below to jump straight into a custom service quote—OEM tooling and certified techs for sedans, crossovers, trucks, and European imports.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter vehicle makes by origin"
            className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-sm border-2 border-[#2C313B] bg-[#1A1D22] p-1.5 lg:self-end"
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
                  className={`min-h-[38px] cursor-pointer rounded-sm px-3.5 py-1.5 font-display text-base font-extrabold tracking-wide uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700] ${
                    active
                      ? 'bg-[#F5B700] text-[#111315]'
                      : 'text-stone-300 hover:bg-[#2C313B] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {visibleMakes.map((make) => (
            <button
              key={make.name}
              type="button"
              onClick={() => onSelectMake(make.name)}
              className="road-card-dark road-card-dark-interactive group flex min-h-[82px] cursor-pointer flex-col justify-between rounded-sm bg-[#1A1D22] p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-2xl font-black tracking-tight text-white uppercase group-hover:text-[#F5B700]">
                  {make.name}
                </span>
                <Car
                  className="h-4 w-4 shrink-0 text-stone-500 transition-colors group-hover:text-[#F5B700]"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-1.5 font-mono text-[11px] text-stone-400 group-hover:text-stone-200">
                {make.specialtyNote}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="pit-lane-stripes" aria-hidden="true" />
    </section>
  );
}
