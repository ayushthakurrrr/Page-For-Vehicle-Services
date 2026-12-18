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
      className="border-b border-slate-200 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#DC2626]">
            Instant Ballpark Pricing
          </p>
          <h2
            id="estimator-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Quick Service Cost Estimator
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Select your vehicle type and common service below for an honest {SHOP_INFO.city} ballpark range—parts, labor, and digital inspection included.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left Column: Vehicle Type & Service Selectors */}
          <div className="flex flex-col justify-between gap-7 rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: Vehicle Type */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#0F172A]">
                  1. Select Vehicle Type
                </span>
                <span className="text-xs text-slate-500">
                  Affects fluid capacity &amp; rotor size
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
                      className={`flex min-h-[76px] cursor-pointer flex-col justify-between rounded-lg border p-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                        isSelected
                          ? 'border-[#0F172A] bg-[#0F172A] text-white'
                          : 'border-slate-200 bg-white text-[#0F172A] hover:border-slate-400'
                      }`}
                    >
                      <span className="font-display text-sm font-bold">
                        {type.id}
                      </span>
                      <span
                        className={`mt-1 text-xs leading-snug ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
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
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#0F172A]">
                  2. Choose a Common Service
                </span>
                <span className="text-xs text-slate-500">
                  Includes written estimate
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
                      className={`flex min-h-[52px] cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] ${
                        isSelected
                          ? 'border-[#DC2626] bg-white text-[#0F172A] ring-1 ring-[#DC2626]'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400 hover:text-[#0F172A]'
                      }`}
                    >
                      <span className="text-sm font-semibold">{serviceName}</span>
                      <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                        {previewRange}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Instant Price Range & Exact Quote CTA */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0F172A] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 font-semibold text-red-400">
                  <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Estimated Total (Parts &amp; Labor)</span>
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{activeEstimate.turnaround}</span>
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-300">
                {vehicleType} · {selectedService}
              </p>

              <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl">
                {activeEstimate.range}
              </p>

              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Final exact pricing depends on your vehicle’s specific trim, engine size, and OEM part availability—always confirmed in writing before work begins.
              </p>

              <div className="mt-6 border-t border-slate-800 pt-5">
                <p className="text-xs font-semibold tracking-tight text-slate-200">
                  What’s included at {SHOP_INFO.name}:
                </p>
                <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                  {activeEstimate.includes.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-5">
              <button
                type="button"
                onClick={handleLockQuote}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#DC2626] px-6 py-3 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Lock In Exact Quote</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-slate-400 tabular-nums">
                <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
                <span>Backed by our {SHOP_INFO.warranty}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
