import { useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { SHOP_INFO } from '../data/shopData';

interface FooterProps {
  onScheduleClick: () => void;
}

export function Footer({ onScheduleClick }: FooterProps) {
  const [mapZoom, setMapZoom] = useState<'neighborhood' | 'street'>('neighborhood');

  return (
    <footer className="bg-[#0F172A] pb-20 text-slate-300 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Column 1: Embedded Interactive Columbus Location Map Placeholder */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-slate-700/80 bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-white">
                  <MapPin className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <span>Shop Location · {SHOP_INFO.cityState}</span>
                </div>
                <div className="inline-flex rounded-md border border-slate-700 bg-slate-800 p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setMapZoom('neighborhood')}
                    className={`cursor-pointer rounded px-2.5 py-1 font-medium transition-colors ${
                      mapZoom === 'neighborhood'
                        ? 'bg-white text-[#0F172A]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Area
                  </button>
                  <button
                    type="button"
                    onClick={() => setMapZoom('street')}
                    className={`cursor-pointer rounded px-2.5 py-1 font-medium transition-colors ${
                      mapZoom === 'street'
                        ? 'bg-white text-[#0F172A]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Street
                  </button>
                </div>
              </div>

              {/* Clean Stylized Vector Street Map */}
              <div className="relative h-56 w-full overflow-hidden bg-[#131F38]">
                <svg
                  viewBox="0 0 480 240"
                  className="h-full w-full"
                  role="img"
                  aria-label={`Map showing ${SHOP_INFO.name} at ${SHOP_INFO.street} near ${SHOP_INFO.mapLandmarks.crossStreetLabel} in ${SHOP_INFO.cityStateFull}`}
                >
                  {/* Subtle Grid Blocks */}
                  <rect width="480" height="240" fill="#131F38" />
                  <rect x="24" y="24" width="120" height="68" rx="4" fill="#192846" />
                  <rect x="170" y="24" width="130" height="68" rx="4" fill="#192846" />
                  <rect x="326" y="24" width="130" height="68" rx="4" fill="#192846" />
                  <rect x="24" y="138" width="120" height="78" rx="4" fill="#192846" />
                  <rect x="170" y="138" width="130" height="78" rx="4" fill="#192846" />
                  <rect x="326" y="138" width="130" height="78" rx="4" fill="#192846" />

                  {/* Highway */}
                  <path
                    d={mapZoom === 'neighborhood' ? 'M 0 38 Q 240 16 480 42' : 'M 0 18 Q 240 4 480 22'}
                    stroke="#334155"
                    strokeWidth="8"
                    fill="none"
                  />
                  <text
                    x="388"
                    y={mapZoom === 'neighborhood' ? '28' : '14'}
                    fill="#94A3B8"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {SHOP_INFO.mapLandmarks.highwayLabel}
                  </text>

                  {/* Cross Street North-South */}
                  <line x1="157" y1="0" x2="157" y2="240" stroke="#475569" strokeWidth="10" />
                  <text
                    x="148"
                    y="196"
                    fill="#94A3B8"
                    fontSize="10"
                    fontWeight="600"
                    transform="rotate(-90 148 196)"
                  >
                    {SHOP_INFO.mapLandmarks.crossStreetLabel}
                  </text>

                  {/* Secondary Cross Street */}
                  <line x1="313" y1="0" x2="313" y2="240" stroke="#334155" strokeWidth="6" />

                  {/* Main Shop Corridor */}
                  <line x1="0" y1="115" x2="480" y2="115" stroke="#64748B" strokeWidth="12" />
                  <text x="26" y="103" fill="#E2E8F0" fontSize="11" fontWeight="600">
                    {SHOP_INFO.mapLandmarks.mainRoadLabel}
                  </text>

                  {/* Shop Location Marker */}
                  <g transform={mapZoom === 'neighborhood' ? 'translate(238, 115)' : 'translate(245, 115)'}>
                    <circle cx="0" cy="0" r="18" fill="#DC2626" fillOpacity="0.22" />
                    <circle cx="0" cy="0" r="8" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
                    <rect x="-82" y="-44" width="164" height="24" rx="4" fill="#0F172A" stroke="#475569" />
                    <text
                      x="0"
                      y="-28"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10.5"
                      fontWeight="700"
                    >
                      {SHOP_INFO.name}
                    </text>
                  </g>
                </svg>

                <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-700/80 bg-[#0F172A]/90 px-3.5 py-2.5 backdrop-blur-xs">
                  <span className="text-xs font-medium text-slate-200">
                    {SHOP_INFO.addressLine}
                  </span>
                  <a
                    href={SHOP_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-400 hover:text-red-300 whitespace-nowrap shrink-0"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-bold text-white">
              Shop Hours &amp; Contact
            </h3>

            <ul className="mt-4 space-y-2.5 text-sm">
              {SHOP_INFO.hoursDetailed.map((row) => (
                <li
                  key={row.days}
                  className="flex items-center justify-between gap-3 border-b border-slate-800 pb-2 text-slate-300"
                >
                  <span>{row.days}</span>
                  <span className="font-medium text-white tabular-nums">{row.time}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={SHOP_INFO.phoneHref}
                className="flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-red-400 tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{SHOP_INFO.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${SHOP_INFO.email}`}
                className="flex items-center gap-2.5 text-slate-300 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{SHOP_INFO.email}</span>
              </a>
              <a
                href={SHOP_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-slate-300 transition-colors hover:text-white"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span>{SHOP_INFO.addressLine}</span>
              </a>
            </div>
          </div>

          {/* Column 3: Service Areas */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Areas We Serve
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {SHOP_INFO.serviceAreas.map((area) => (
                <li key={area}>
                  {area}, {SHOP_INFO.stateAbbr}
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5 shrink-0 text-red-400" aria-hidden="true" />
              <span>Same-day service on most visits</span>
            </p>
          </div>

          {/* Column 4: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-base font-bold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#services" className="text-slate-300 transition-colors hover:text-white">
                  Auto Repair Services
                </a>
              </li>
              <li>
                <a href="#vehicles" className="text-slate-300 transition-colors hover:text-white">
                  Vehicles We Service
                </a>
              </li>
              <li>
                <a href="#why-us" className="text-slate-300 transition-colors hover:text-white">
                  Digital Inspections &amp; Warranty
                </a>
              </li>
              <li>
                <a href="#cost-estimator" className="text-slate-300 transition-colors hover:text-white">
                  Cost Estimator
                </a>
              </li>
              <li>
                <a href="#specials" className="text-slate-300 transition-colors hover:text-white">
                  Coupons &amp; Specials
                </a>
              </li>
              <li>
                <a href="#reviews" className="text-slate-300 transition-colors hover:text-white">
                  Customer Reviews
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onScheduleClick}
                  className="cursor-pointer font-semibold text-red-400 transition-colors hover:text-red-300"
                >
                  Schedule Appointment
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {SHOP_INFO.name}. {SHOP_INFO.tagline} in {SHOP_INFO.cityStateFull}.
          </p>
          <p className="tabular-nums">
            {SHOP_INFO.warranty}
          </p>
        </div>
      </div>
    </footer>
  );
}
