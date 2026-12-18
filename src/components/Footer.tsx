import { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';
import { HighwayShield } from './HighwayShield';

interface FooterProps {
  onScheduleClick: () => void;
}

export function Footer({ onScheduleClick }: FooterProps) {
  const [mapZoom, setMapZoom] = useState<'neighborhood' | 'street'>('neighborhood');

  return (
    <footer className="asphalt-surface pb-24 text-stone-300 md:pb-0">
      <div className="highway-red-yellow-divider" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Column 1: Embedded Interactive Highway Map Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-md border-2 border-[#F5B700] bg-[#111315] shadow-[6px_6px_0_#F5B700]">
              <div className="flex items-center justify-between border-b-2 border-[#2C313B] bg-[#1A1D22] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <HighwayShield label="161" className="h-6 w-6 shrink-0" />
                  <span className="font-display text-lg font-extrabold tracking-wide text-white uppercase">
                    Location · {SHOP_INFO.cityState}
                  </span>
                </div>
                <div className="inline-flex rounded-sm border border-[#2C313B] bg-[#111315] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setMapZoom('neighborhood')}
                    className={`cursor-pointer rounded-sm px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                      mapZoom === 'neighborhood'
                        ? 'bg-[#F5B700] text-[#111315]'
                        : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    Area
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom('street')}
                    className={`cursor-pointer rounded-sm px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-colors ${
                      mapZoom === 'street'
                        ? 'bg-[#F5B700] text-[#111315]'
                        : 'text-stone-300 hover:text-white'
                    }`}
                  >
                    Street
                  </button>
                </div>
              </div>

              {/* Stylized Highway Asphalt Street Map */}
              <div className="relative h-56 w-full overflow-hidden bg-[#14171B]">
                <svg
                  viewBox="0 0 480 240"
                  className="h-full w-full"
                  role="img"
                  aria-label={`Map showing ${SHOP_INFO.name} at ${SHOP_INFO.street} near ${SHOP_INFO.mapLandmarks.crossStreetLabel} in ${SHOP_INFO.cityStateFull}`}
                >
                  <rect width="480" height="240" fill="#14171B" />
                  <rect x="24" y="24" width="120" height="68" rx="2" fill="#1E2228" />
                  <rect x="170" y="24" width="130" height="68" rx="2" fill="#1E2228" />
                  <rect x="326" y="24" width="130" height="68" rx="2" fill="#1E2228" />
                  <rect x="24" y="138" width="120" height="78" rx="2" fill="#1E2228" />
                  <rect x="170" y="138" width="130" height="78" rx="2" fill="#1E2228" />
                  <rect x="326" y="138" width="130" height="78" rx="2" fill="#1E2228" />

                  {/* Highway */}
                  <path
                    d={mapZoom === 'neighborhood' ? 'M 0 38 Q 240 16 480 42' : 'M 0 18 Q 240 4 480 22'}
                    stroke="#2E333C"
                    strokeWidth="10"
                    fill="none"
                  />
                  <path
                    d={mapZoom === 'neighborhood' ? 'M 0 38 Q 240 16 480 42' : 'M 0 18 Q 240 4 480 22'}
                    stroke="#F5B700"
                    strokeWidth="1.5"
                    strokeDasharray="10 8"
                    fill="none"
                  />
                  <text
                    x="375"
                    y={mapZoom === 'neighborhood' ? '26' : '13'}
                    fill="#D6D3D1"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {SHOP_INFO.mapLandmarks.highwayLabel}
                  </text>

                  {/* Cross Street */}
                  <line x1="157" y1="0" x2="157" y2="240" stroke="#363B45" strokeWidth="10" />
                  <text
                    x="147"
                    y="196"
                    fill="#A8A29E"
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    transform="rotate(-90 147 196)"
                  >
                    {SHOP_INFO.mapLandmarks.crossStreetLabel}
                  </text>

                  {/* Secondary Cross Street */}
                  <line x1="313" y1="0" x2="313" y2="240" stroke="#282C34" strokeWidth="6" />

                  {/* Main Shop Highway Corridor */}
                  <line x1="0" y1="115" x2="480" y2="115" stroke="#2E333C" strokeWidth="16" />
                  <line
                    x1="0"
                    y1="115"
                    x2="480"
                    y2="115"
                    stroke="#F5B700"
                    strokeWidth="2"
                    strokeDasharray="14 10"
                  />
                  <text
                    x="24"
                    y="100"
                    fill="#F5B700"
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {SHOP_INFO.mapLandmarks.mainRoadLabel}
                  </text>

                  {/* Shop Marker */}
                  <g transform={mapZoom === 'neighborhood' ? 'translate(238, 115)' : 'translate(245, 115)'}>
                    <circle cx="0" cy="0" r="18" fill="#E1251B" fillOpacity="0.28" />
                    <circle cx="0" cy="0" r="8" fill="#E1251B" stroke="#FFFFFF" strokeWidth="2.5" />
                    <rect x="-86" y="-45" width="172" height="25" rx="2" fill="#E1251B" stroke="#FFFFFF" strokeWidth="1.5" />
                    <text
                      x="0"
                      y="-29"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10.5"
                      fontWeight="800"
                      fontFamily="Barlow Condensed, sans-serif"
                    >
                      {SHOP_INFO.name.toUpperCase()}
                    </text>
                  </g>
                </svg>

                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-sm border border-[#2C313B] bg-[#111315]/95 px-3.5 py-2.5 backdrop-blur-xs">
                  <span className="font-mono text-[11px] font-medium text-stone-200">
                    {SHOP_INFO.addressLine}
                  </span>
                  <a
                    href={SHOP_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold tracking-wide text-[#F5B700] uppercase hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Hours & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-2xl font-black tracking-wide text-[#F5B700] uppercase">
              Shop Hours &amp; Contact
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm">
              {SHOP_INFO.hoursDetailed.map((row) => (
                <li
                  key={row.days}
                  className="flex items-center justify-between gap-3 border-b border-[#2C313B] pb-2 text-stone-300"
                >
                  <span>{row.days}</span>
                  <span className="font-mono text-xs font-bold text-white tabular-nums">
                    {row.time}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-3 text-sm">
              <a
                href={SHOP_INFO.phoneHref}
                className="flex items-center gap-2.5 font-mono font-bold text-[#F5B700] transition-colors hover:text-white tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#E1251B]" aria-hidden="true" />
                <span>{SHOP_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SHOP_INFO.email}`}
                className="flex items-center gap-2.5 text-stone-300 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <span>{SHOP_INFO.email}</span>
              </a>
              <a
                href={SHOP_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-stone-300 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <span>{SHOP_INFO.addressLine}</span>
              </a>
            </div>
          </div>

          {/* Column 3: Service Areas */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-black tracking-wide text-[#F5B700] uppercase">
              Areas Served
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-stone-300">
              {SHOP_INFO.serviceAreas.map((area) => (
                <li key={area} className="font-medium">
                  {area}, {SHOP_INFO.stateAbbr}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-stone-400">
              <Clock className="h-3.5 w-3.5 shrink-0 text-[#F5B700]" aria-hidden="true" />
              <span>{SHOP_INFO.sameDayNote} available</span>
            </p>
          </div>

          {/* Column 4: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-black tracking-wide text-[#F5B700] uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <a href="#services" className="text-stone-300 transition-colors hover:text-[#F5B700]">
                  Auto Repair Services
                </a>
              </li>
              <li>
                <a href="#vehicles" className="text-stone-300 transition-colors hover:text-[#F5B700]">
                  Vehicles We Service
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-stone-300 transition-colors hover:text-[#F5B700]">
                  Digital Inspections
                </a>
              </li>
              <li>
                <a href="#cost-estimator" className="text-stone-300 transition-colors hover:text-[#F5B700]">
                  Cost Estimator
                </a>
              </li>
              <li>
                <a href="#specials" className="text-stone-300 transition-colors hover:text-[#F5B700]">
                  Coupons &amp; Specials
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-stone-300 transition-colors hover:text-[#F5B700]">
                  Customer Reviews
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onScheduleClick}
                  className="cursor-pointer font-display text-lg font-extrabold tracking-wide text-[#E1251B] uppercase transition-colors hover:text-[#F5B700]"
                >
                  Schedule Service →
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t-2 border-[#2C313B] pt-8 text-xs text-stone-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SHOP_INFO.name}. {SHOP_INFO.tagline} in {SHOP_INFO.cityStateFull}.
          </p>
          <p className="font-mono font-semibold text-[#F5B700] tabular-nums">
            {SHOP_INFO.warranty}
          </p>
        </div>
      </div>
    </footer>
  );
}
