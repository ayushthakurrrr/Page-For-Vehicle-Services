import { useState } from 'react';
import { ArrowRight, Calculator, Check, Clock, ShieldCheck } from 'lucide-react';
import {
  COST_ESTIMATES,
  ESTIMATOR_SERVICES,
  ESTIMATOR_VEHICLE_TYPES,
  SHOP_INFO,
  type BookingServiceOption,
  type EstimatorServiceType,
  type EstimatorVehicleType,
} from '../data/shopData';
import { ShopImage } from './ShopImage';

export interface EstimatorQuoteSelection {
  bookingService: BookingServiceOption;
  serviceLabel: EstimatorServiceType;
  vehicleType: EstimatorVehicleType;
  priceRange: string;
}

interface CostEstimatorSectionProps {
  onLockInQuote: (selection: EstimatorQuoteSelection) => void;
}

export function CostEstimatorSection({ onLockInQuote }: CostEstimatorSectionProps) {
  const [vehicleType, setVehicleType] = useState<EstimatorVehicleType>('Sedan');
  const [selectedService, setSelectedService] = useState<EstimatorServiceType>(
    'Front Brake Pads & Rotors',
  );

  const activeEstimate = COST_ESTIMATES[selectedService][vehicleType];

  const handleLockQuote = () => {
    onLockInQuote({
      bookingService: activeEstimate.bookingCheckbox,
      serviceLabel: selectedService,
      vehicleType,
      priceRange: activeEstimate.range,
    });
  };

  return (
    <section
      id="cost-estimator"
      aria-labelledby="estimator-heading"
      className="relative overflow-hidden bg-[#111315] text-white"
    >
      {/* Dramatic Night Highway Horizon Backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <ShopImage
          src="/src/assets/images/highway_night_drive_1797616052182.jpg"
          alt="American highway at dusk with glowing golden centerlines and tail-light streaks"
          className="h-full w-full object-cover object-center opacity-35"
          fallbackTitle="Highway Service Pricing"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#111315] via-[#111315]/75 to-[#111315]"
        />
      </div>

      <div className="road-centerline-bar relative z-10" aria-hidden="true" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold tracking-wider text-[#F5B700] uppercase">
            Instant Ballpark Pricing Board
          </p>
          <h2
            id="estimator-heading"
            className="mt-2 font-display text-4xl font-black tracking-tight text-white uppercase sm:text-5xl"
            style={{ textWrap: 'balance', lineHeight: 0.96 }}
          >
            Quick Service Cost Estimator
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stone-200">
            Pick your vehicle class and common service for an honest {SHOP_INFO.city} ballpark range—parts, labor, and digital inspection included.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: Tactile Selector Console */}
          <div className="road-card-dark flex flex-col justify-between gap-7 rounded-md bg-[#1A1D22]/95 p-6 backdrop-blur-xs sm:p-8 lg:col-span-7">
            {/* Step 1: Vehicle Type */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-xl font-black tracking-wide text-white uppercase">
                  01. Select Vehicle Class
                </span>
                <span className="font-mono text-xs text-stone-400">
                  Adjusts fluid &amp; rotor spec
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Vehicle type"
                className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {ESTIMATOR_VEHICLE_TYPES.map((type) => {
                  const isSelected = vehicleType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setVehicleType(type.id)}
                      className={`flex min-h-[82px] cursor-pointer flex-col justify-between rounded-sm border-2 p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700] ${
                        isSelected
                          ? 'border-[#F5B700] bg-[#F5B700] text-[#111315] shadow-[4px_4px_0_#070809] -translate-y-0.5'
                          : 'border-[#2C313B] bg-[#111315] text-white hover:border-[#F5B700]'
                      }`}
                    >
                      <span className="font-display text-xl font-black tracking-tight uppercase">
                        {type.id}
                      </span>
                      <span
                        className={`mt-1 text-xs leading-snug ${
                          isSelected ? 'text-[#111315]/80 font-medium' : 'text-stone-400'
                        }`}
                      >
                        {type.examples}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Common Service */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-xl font-black tracking-wide text-white uppercase">
                  02. Choose a Common Service
                </span>
                <span className="font-mono text-xs text-stone-400">
                  Written estimate included
                </span>
              </div>

              <div
                role="radiogroup"
                aria-label="Common automotive service"
                className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {ESTIMATOR_SERVICES.map((serviceName) => {
                  const isSelected = selectedService === serviceName;
                  const previewRange = COST_ESTIMATES[serviceName][vehicleType].range;
                  return (
                    <button
                      key={serviceName}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedService(serviceName)}
                      className={`flex min-h-[54px] cursor-pointer items-center justify-between gap-3 rounded-sm border-2 px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700] ${
                        isSelected
                          ? 'border-[#E1251B] bg-[#E1251B] text-white shadow-[4px_4px_0_#070809]'
                          : 'border-[#2C313B] bg-[#111315] text-stone-200 hover:border-[#F5B700] hover:text-white'
                      }`}
                    >
                      <span className="text-sm font-bold">{serviceName}</span>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums whitespace-nowrap shrink-0 ${
                          isSelected ? 'text-[#F5B700]' : 'text-stone-400'
                        }`}
                      >
                        {previewRange}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Illuminated Service Bay Price Readout Board */}
          <div className="flex flex-col justify-between rounded-md border-2 border-[#F5B700] bg-[#111315] p-6 text-white shadow-[7px_7px_0_#F5B700] sm:p-8 lg:col-span-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2C313B] pb-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#F5B700] uppercase">
                  <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Parts &amp; Labor Estimate</span>
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-stone-300 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-[#E1251B]" aria-hidden="true" />
                  <span>{activeEstimate.turnaround}</span>
                </span>
              </div>

              <p className="mt-5 font-display text-lg font-extrabold tracking-wide text-stone-300 uppercase">
                {vehicleType} · {selectedService}
              </p>

              <p className="mt-1 font-display text-6xl font-black tracking-tight text-[#F5B700] tabular-nums sm:text-7xl leading-none">
                {activeEstimate.range}
              </p>

              <p className="mt-3 text-xs leading-relaxed text-stone-400">
                Final exact pricing depends on trim, engine size, and OEM part availability—always confirmed in writing before any work starts.
              </p>

              <div className="mt-6 border-t-2 border-dashed border-[#2C313B] pt-5">
                <p className="font-mono text-xs font-bold text-stone-200 uppercase">
                  Included at {SHOP_INFO.name}:
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-200">
                  {activeEstimate.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B700]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-[#2C313B] pt-5">
              <button
                type="button"
                onClick={handleLockQuote}
                className="btn-highway-dark inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#E1251B] px-6 py-3 font-display text-xl font-black tracking-wide text-white uppercase hover:bg-[#C61E15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
              >
                <span>Lock In Exact Quote</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 font-mono text-[11px] text-stone-400 tabular-nums">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <span>{SHOP_INFO.warranty}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
