import { SHOP_CONFIG, SHOP_DERIVED } from '../config/shopConfig';

export type ServiceCategory = 'all' | 'maintenance' | 'mechanical' | 'tires';

export interface ServiceItem {
  id: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  iconName:
    | 'Droplets'
    | 'Disc'
    | 'Cpu'
    | 'CircleDot'
    | 'Snowflake'
    | 'Cog'
    | 'BatteryCharging'
    | 'ClipboardCheck';
  turnaround: string;
  description: string;
  highlights: string;
}

export type VehicleOrigin = 'all' | 'domestic' | 'asian' | 'european';

export interface VehicleMake {
  name: string;
  origin: Exclude<VehicleOrigin, 'all'>;
  specialtyNote: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  neighborhood: string;
  vehicle: string;
  servicePerformed: string;
  dateLabel: string;
  rating: number;
  quote: string;
}

export const SHOP_INFO = {
  ...SHOP_CONFIG,
  ...SHOP_DERIVED,
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'oil-change',
    title: 'Oil Change & Maintenance',
    category: 'maintenance',
    iconName: 'Droplets',
    turnaround: '45 min',
    description:
      'Full-synthetic motor oil, OEM-grade filters, fluid top-offs, and a 32-point digital safety inspection with photos.',
    highlights: 'Factory schedule compliant',
  },
  {
    id: 'brake-repair',
    title: 'Brake Repair & Replacement',
    category: 'tires',
    iconName: 'Disc',
    turnaround: 'Same-day',
    description:
      'Ceramic brake pads, coated rotors, caliper service, and hydraulic brake fluid flushes measured to exact millimeter specs.',
    highlights: 'Quiet, low-dust hardware',
  },
  {
    id: 'engine-diagnostics',
    title: 'Engine Diagnostics',
    category: 'mechanical',
    iconName: 'Cpu',
    turnaround: '1–2 hrs',
    description:
      'Factory-level Check Engine Light scanning, oscilloscope testing, and root-cause testing so you never pay for guesswork.',
    highlights: 'Check Engine Light specialists',
  },
  {
    id: 'tires-alignment',
    title: 'Tires & Wheel Alignment',
    category: 'tires',
    iconName: 'CircleDot',
    turnaround: '60–90 min',
    description:
      'Michelin, Continental, and Goodyear tire mounting, road-force balancing, and precision four-wheel laser alignment.',
    highlights: 'Free lifetime rotations',
  },
  {
    id: 'ac-heating',
    title: 'AC & Heating Repair',
    category: 'mechanical',
    iconName: 'Snowflake',
    turnaround: 'Same-day',
    description:
      `R-134a and R-1234yf refrigerant recharge, UV leak detection, compressor replacement, and heater core service for ${SHOP_CONFIG.stateName} seasons.`,
    highlights: 'Pressure & dye tested',
  },
  {
    id: 'transmission-service',
    title: 'Transmission Service',
    category: 'mechanical',
    iconName: 'Cog',
    turnaround: 'Same-day',
    description:
      'Fluid exchanges, filter replacements, and drivability diagnostics for automatic, CVT, and dual-clutch transmissions.',
    highlights: 'OEM-spec fluids only',
  },
  {
    id: 'battery-electrical',
    title: 'Battery & Electrical',
    category: 'maintenance',
    iconName: 'BatteryCharging',
    turnaround: '45 min',
    description:
      'Cold-cranking load testing, AGM battery replacement, alternators, starters, and parasitic draw troubleshooting.',
    highlights: 'Winter-ready testing',
  },
  {
    id: 'pre-purchase-inspection',
    title: 'Pre-Purchase Inspections',
    category: 'maintenance',
    iconName: 'ClipboardCheck',
    turnaround: '60 min',
    description:
      'Comprehensive road test, undercarriage rust check, computer scan, and photographed report before you buy a used car.',
    highlights: 'Photo report sent to your phone',
  },
];

export const VEHICLE_MAKES: VehicleMake[] = [
  { name: 'Ford', origin: 'domestic', specialtyNote: 'F-150, Explorer, Escape' },
  { name: 'Chevrolet', origin: 'domestic', specialtyNote: 'Silverado, Equinox, Traverse' },
  { name: 'Jeep', origin: 'domestic', specialtyNote: 'Grand Cherokee, Wrangler' },
  { name: 'GMC', origin: 'domestic', specialtyNote: 'Sierra, Acadia, Terrain' },
  { name: 'Dodge / Ram', origin: 'domestic', specialtyNote: 'Ram 1500, Durango' },
  { name: 'Toyota', origin: 'asian', specialtyNote: 'RAV4, Camry, Highlander, Tacoma' },
  { name: 'Honda', origin: 'asian', specialtyNote: 'CR-V, Civic, Accord, Pilot' },
  { name: 'Subaru', origin: 'asian', specialtyNote: 'Outback, Forester, Crosstrek' },
  { name: 'Nissan', origin: 'asian', specialtyNote: 'Rogue, Altima, Frontier' },
  { name: 'Mazda', origin: 'asian', specialtyNote: 'CX-5, CX-50, Mazda3' },
  { name: 'Hyundai & Kia', origin: 'asian', specialtyNote: 'Tucson, Telluride, Sportage' },
  { name: 'BMW', origin: 'european', specialtyNote: 'X3, X5, 3 Series' },
  { name: 'Mercedes-Benz', origin: 'european', specialtyNote: 'GLC, GLE, C-Class' },
  { name: 'Volkswagen', origin: 'european', specialtyNote: 'Tiguan, Atlas, Jetta' },
  { name: 'Audi', origin: 'european', specialtyNote: 'Q5, Q7, A4' },
  { name: 'Volvo', origin: 'european', specialtyNote: 'XC60, XC90' },
];

export const TRUST_PILLARS = [
  {
    number: '01',
    title: 'ASE-Certified Master Technicians',
    description:
      'Every bay is staffed by factory-trained, ASE Master Certified mechanics equipped with OEM diagnostic tooling for Domestic, Asian, and European vehicles.',
  },
  {
    number: '02',
    title: 'Digital Vehicle Inspections (DVI) via Text',
    description:
      'Never take a mechanic’s word on blind faith. We text clear photos and technician measurements of your brakes, tires, fluids, and belts straight to your phone.',
  },
  {
    number: '03',
    title: 'Upfront Written Estimates',
    description:
      'You receive an itemized parts-and-labor estimate before we turn a wrench. Zero surprise fees, zero high-pressure upsells, and no unauthorized repairs.',
  },
  {
    number: '04',
    title: '3-Year / 36,000-Mile Nationwide Warranty',
    description:
      `Every qualifying repair is backed by our ${SHOP_CONFIG.warranty.toLowerCase()}—giving you coverage at home in ${SHOP_CONFIG.city} or on the road.`,
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Sarah Jenkins',
    neighborhood: `${SHOP_CONFIG.serviceAreas[1] ?? SHOP_CONFIG.city}, ${SHOP_CONFIG.stateAbbr}`,
    vehicle: '2019 Honda CR-V',
    servicePerformed: 'Brake Pad & Rotor Replacement',
    dateLabel: '2 weeks ago',
    rating: 5,
    quote:
      `Booked a morning appointment on ${SHOP_CONFIG.street} for squeaking brakes. They texted photos of my rear pads at 2mm and front pads still at 6mm—telling me honestly I only needed rear brakes right now. Fair price and finished before 1:00 PM.`,
  },
  {
    id: 'rev-2',
    author: 'Marcus Holloway',
    neighborhood: `${SHOP_CONFIG.serviceAreas[3] ?? SHOP_CONFIG.city}, ${SHOP_CONFIG.stateAbbr}`,
    vehicle: '2020 Ford F-150',
    servicePerformed: 'AC Compressor & Recharge',
    dateLabel: '1 month ago',
    rating: 5,
    quote:
      `My truck’s AC quit blowing cold during a 92-degree ${SHOP_CONFIG.stateName} week. They ran a pressure dye test, showed me the leaking seal in the digital inspection link, gave me a clean written estimate, and even lent me a free loaner car so I didn’t miss work.`,
  },
  {
    id: 'rev-3',
    author: 'Elena Kowalski',
    neighborhood: `${SHOP_CONFIG.serviceAreas[2] ?? SHOP_CONFIG.city}, ${SHOP_CONFIG.stateAbbr}`,
    vehicle: '2021 Subaru Outback',
    servicePerformed: '4 New Tires & Laser Alignment',
    dateLabel: '1 month ago',
    rating: 5,
    quote:
      `Dealer quoted me noticeably more for Michelin CrossClimate2 tires and an alignment. ${SHOP_CONFIG.shortName} Auto matched the tire price, completed the four-wheel alignment in 90 minutes, and gave me the before-and-after spec printout.`,
  },
  {
    id: 'rev-4',
    author: 'David Patel',
    neighborhood: `${SHOP_CONFIG.city}, ${SHOP_CONFIG.stateAbbr}`,
    vehicle: '2017 BMW X3',
    servicePerformed: 'Check Engine Light Diagnostic',
    dateLabel: '2 months ago',
    rating: 5,
    quote:
      `Another shop told me I needed a full catalytic converter replacement. ${SHOP_CONFIG.shortName}’s master tech actually smoke-tested the intake and found a cracked PCV breather hose. Saved me over $1,100 because they diagnosed the real issue instead of guessing.`,
  },
];

export const SAMPLE_DVI_ITEMS = [
  {
    component: 'Front Brake Pads & Rotors',
    measurement: '7 mm remaining',
    status: 'Pass',
    note: 'Even wear across both front pads. Clean slide pins.',
  },
  {
    component: 'Rear Brake Pads & Rotors',
    measurement: '2 mm remaining',
    status: 'Action Recommended',
    note: 'Inner pad near wear indicator. Quote attached for ceramic pads + coated rotors.',
  },
  {
    component: 'Tire Tread Depth (All 4)',
    measurement: '6/32" – 7/32"',
    status: 'Pass',
    note: 'Adjusted pressure to 35 PSI cold. Rotation recommended at next oil service.',
  },
  {
    component: '12V Battery State of Health',
    measurement: '640 / 650 CCA',
    status: 'Pass',
    note: 'Strong cranking output and clean terminal connections.',
  },
];

export type BookingServiceOption =
  | 'Oil Change'
  | 'Brakes'
  | 'Check Engine Light'
  | 'Tires'
  | 'AC Repair'
  | 'Other';

export const BOOKING_SERVICE_OPTIONS: BookingServiceOption[] = [
  'Oil Change',
  'Brakes',
  'Check Engine Light',
  'Tires',
  'AC Repair',
  'Other',
];

export type EstimatorVehicleType = 'Sedan' | 'SUV/Crossover' | 'Pickup Truck';

export type EstimatorServiceType =
  | 'Synthetic Oil Change'
  | 'Front Brake Pads & Rotors'
  | 'AC Recharge'
  | 'Wheel Alignment'
  | 'Diagnostic Scan';

export interface CostEstimateDetail {
  range: string;
  turnaround: string;
  includes: string[];
  bookingCheckbox: BookingServiceOption;
}

export const ESTIMATOR_VEHICLE_TYPES: {
  id: EstimatorVehicleType;
  examples: string;
}[] = [
  { id: 'Sedan', examples: 'Accord, Camry, Civic, Malibu, 3 Series' },
  { id: 'SUV/Crossover', examples: 'CR-V, RAV4, Outback, Explorer, X5' },
  { id: 'Pickup Truck', examples: 'F-150, Silverado 1500, Tacoma, Ram' },
];

export const ESTIMATOR_SERVICES: EstimatorServiceType[] = [
  'Synthetic Oil Change',
  'Front Brake Pads & Rotors',
  'AC Recharge',
  'Wheel Alignment',
  'Diagnostic Scan',
];

export const COST_ESTIMATES: Record<
  EstimatorServiceType,
  Record<EstimatorVehicleType, CostEstimateDetail>
> = {
  'Synthetic Oil Change': {
    Sedan: {
      range: '$75 – $105',
      turnaround: '45 minutes',
      includes: [
        'Up to 5 quarts full-synthetic motor oil & OEM-grade filter',
        '32-point Digital Vehicle Inspection with photos texted to you',
        'Fluid top-offs, tire pressure reset & reminder sticker',
      ],
      bookingCheckbox: 'Oil Change',
    },
    'SUV/Crossover': {
      range: '$85 – $120',
      turnaround: '45 minutes',
      includes: [
        'Up to 6 quarts full-synthetic motor oil & OEM-grade filter',
        '32-point Digital Vehicle Inspection with photos texted to you',
        'AWD/4WD fluid check & tire pressure calibration',
      ],
      bookingCheckbox: 'Oil Change',
    },
    'Pickup Truck': {
      range: '$95 – $140',
      turnaround: '50 minutes',
      includes: [
        '6–8 quarts full-synthetic motor oil & heavy-duty filter',
        '32-point Digital Vehicle Inspection with undercarriage check',
        'Differential, transfer case & tire pressure inspection',
      ],
      bookingCheckbox: 'Oil Change',
    },
  },
  'Front Brake Pads & Rotors': {
    Sedan: {
      range: '$280 – $420',
      turnaround: 'Same-day (2 hrs)',
      includes: [
        'Quiet ceramic front brake pads & Geomet rust-coated rotors',
        'Caliper slide-pin cleaning, lubrication & hardware kit',
        '3-Year / 36,000-Mile Nationwide Parts & Labor Warranty',
      ],
      bookingCheckbox: 'Brakes',
    },
    'SUV/Crossover': {
      range: '$340 – $490',
      turnaround: 'Same-day (2 hrs)',
      includes: [
        'Severe-duty ceramic pads & corrosion-resistant front rotors',
        'Caliper bracket service, torque calibration & road test',
        '3-Year / 36,000-Mile Nationwide Parts & Labor Warranty',
      ],
      bookingCheckbox: 'Brakes',
    },
    'Pickup Truck': {
      range: '$410 – $580',
      turnaround: 'Same-day (2.5 hrs)',
      includes: [
        'Heavy-duty ceramic pads & high-carbon coated front rotors',
        'Hub flange rust removal, slide-pin service & brake fluid check',
        '3-Year / 36,000-Mile Nationwide Parts & Labor Warranty',
      ],
      bookingCheckbox: 'Brakes',
    },
  },
  'AC Recharge': {
    Sedan: {
      range: '$165 – $245',
      turnaround: '60 – 90 minutes',
      includes: [
        'Refrigerant recovery, vacuum leak hold test & exact charge (R-134a)',
        'UV fluorescent dye injection to spot hidden seal leaks',
        'Vent temperature & compressor clutch performance verification',
      ],
      bookingCheckbox: 'AC Repair',
    },
    'SUV/Crossover': {
      range: '$185 – $275',
      turnaround: '60 – 90 minutes',
      includes: [
        'Dual-zone system recovery, vacuum test & OEM-spec recharge',
        'UV dye leak inspection across condenser, lines & evaporator',
        'Cabin air filter check & front/rear vent temperature test',
      ],
      bookingCheckbox: 'AC Repair',
    },
    'Pickup Truck': {
      range: '$195 – $285',
      turnaround: '60 – 90 minutes',
      includes: [
        'Full evac & recharge to factory weight with UV leak-trace dye',
        'High/low pressure gauge diagnostics & condenser fan test',
        'Written estimate before any component repair if leak found',
      ],
      bookingCheckbox: 'AC Repair',
    },
  },
  'Wheel Alignment': {
    Sedan: {
      range: '$110 – $145',
      turnaround: '60 minutes',
      includes: [
        'Four-wheel precision laser camber, caster & toe adjustment',
        'Steering angle sensor reset & pre-alignment suspension check',
        'Before-and-after alignment specification printout',
      ],
      bookingCheckbox: 'Tires',
    },
    'SUV/Crossover': {
      range: '$125 – $165',
      turnaround: '60 – 75 minutes',
      includes: [
        'Four-wheel AWD/4WD laser alignment & ride-height verification',
        'Tire treadwear inspection & cold PSI adjustment',
        'Before-and-after alignment specification printout',
      ],
      bookingCheckbox: 'Tires',
    },
    'Pickup Truck': {
      range: '$135 – $185',
      turnaround: '75 – 90 minutes',
      includes: [
        'Truck & 4x4 laser alignment with ball-joint & tie-rod check',
        'Centering steering wheel & checking rear axle thrust angle',
        'Before-and-after alignment specification printout',
      ],
      bookingCheckbox: 'Tires',
    },
  },
  'Diagnostic Scan': {
    Sedan: {
      range: '$115 – $155',
      turnaround: '1 – 2 hours',
      includes: [
        'Factory-level fault code scan & live sensor waveform testing',
        'Targeted pinpoint electrical or smoke leak verification',
        'Written repair plan with photos—diagnostic fee credited toward repair',
      ],
      bookingCheckbox: 'Check Engine Light',
    },
    'SUV/Crossover': {
      range: '$115 – $165',
      turnaround: '1 – 2 hours',
      includes: [
        'Multi-module OEM computer scan & freeze-frame data analysis',
        'Pinpoint component verification (never just a parts-store code read)',
        'Digital inspection photos & upfront written estimate',
      ],
      bookingCheckbox: 'Check Engine Light',
    },
    'Pickup Truck': {
      range: '$125 – $175',
      turnaround: '1 – 2 hours',
      includes: [
        'Powertrain, ABS & electrical system factory-level testing',
        'Load testing, fuel trim & ignition waveform verification',
        'Itemized repair estimate reviewed with you before any work',
      ],
      bookingCheckbox: 'Check Engine Light',
    },
  },
};

export interface ShopCoupon {
  id: string;
  discountHeadline: string;
  title: string;
  description: string;
  code: string;
  validThrough: string;
  terms: string;
  bookingCheckbox: BookingServiceOption;
}

export const SHOP_COUPONS: ShopCoupon[] = [
  {
    id: 'brake-25',
    discountHeadline: '$25 Off',
    title: 'Any Brake Pad & Rotor Service',
    description:
      'Applies to front or rear brake pad & rotor replacement, including caliper slide-pin service and digital thickness photos.',
    code: 'BRAKE25',
    validThrough: 'Valid through end of month',
    terms:
      'Valid on any single-axle or dual-axle brake service over $200. Cannot be combined with other offers. Present code at check-in.',
    bookingCheckbox: 'Brakes',
  },
  {
    id: 'oil-15',
    discountHeadline: '$15 Off',
    title: 'Full Synthetic Oil Change',
    description:
      'Includes up to 6 quarts full-synthetic oil, OEM-grade filter, fluid top-offs, tire pressure check, and 32-point photo inspection.',
    code: 'SYNTH15',
    validThrough: 'Valid through end of month',
    terms:
      'Includes up to 6 quarts synthetic oil. Additional quarts or specialty European cartridge filters priced separately. One coupon per visit.',
    bookingCheckbox: 'Oil Change',
  },
  {
    id: 'cel-free',
    discountHeadline: 'Free',
    title: 'Check Engine Light Code Scan',
    description:
      'Complimentary OBD-II fault code retrieval and initial technician review with digital warning summary—no obligation.',
    code: 'CELSCAN',
    validThrough: 'Valid through end of month',
    terms:
      'Covers OBD-II fault code retrieval and initial technician review. In-depth pinpoint electrical/smoke diagnostics quoted separately if needed.',
    bookingCheckbox: 'Check Engine Light',
  },
];


