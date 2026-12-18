export interface ShopHoursRow {
  days: string;
  time: string;
}

export interface ShopConfig {
  /** Full business name displayed in header, hero, footer, and page title */
  name: string;
  /** Short brand name used in conversational copy (e.g., "Why Columbus Drivers Trust Buckeye") */
  shortName: string;
  /** Prefix for generated appointment confirmation codes (e.g., "BAT-48291") */
  bookingRefPrefix: string;
  /** Short tagline used in the footer copyright line */
  tagline: string;

  /** Street address and location details */
  street: string;
  corridorName: string;
  city: string;
  stateAbbr: string;
  stateName: string;
  zip: string;

  /** Contact channels */
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  directionsUrl: string;

  /** Operating hours */
  hoursSummary: string;
  hoursDetailed: ShopHoursRow[];

  /** Ratings, reviews & warranty claims */
  ratingScore: string;
  ratingCountDisplay: string;
  exactReviewCount: number;
  warranty: string;
  warrantyFull: string;
  sameDayNote: string;
  loanerNote: string;

  /** Local market & service area coverage */
  serviceAreas: string[];
  reviewedAreasHeadline: string;
  shuttleCoverage: string;
  mapLandmarks: {
    highwayLabel: string;
    crossStreetLabel: string;
    mainRoadLabel: string;
  };
}

/**
 * Edit this single object to rebrand the entire site for any auto repair shop.
 */
export const SHOP_CONFIG: ShopConfig = {
  name: 'Buckeye Auto & Tire Care',
  shortName: 'Buckeye',
  bookingRefPrefix: 'BAT',
  tagline: 'Independent ASE-Certified Auto Repair & Tire Center',

  street: '4520 W Dublin-Granville Rd',
  corridorName: 'West Dublin-Granville Road',
  city: 'Columbus',
  stateAbbr: 'OH',
  stateName: 'Ohio',
  zip: '43235',

  phoneDisplay: '(614) 555-0194',
  phoneHref: 'tel:+16145550194',
  email: 'service@buckeyeautocare.com',
  directionsUrl:
    'https://maps.google.com/?q=4520+W+Dublin-Granville+Rd,+Columbus,+OH+43235',

  hoursSummary: 'Mon–Fri: 7:30 AM – 6:00 PM | Sat: 8:00 AM – 3:00 PM',
  hoursDetailed: [
    { days: 'Monday – Friday', time: '7:30 AM – 6:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 3:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],

  ratingScore: '4.9',
  ratingCountDisplay: '340+',
  exactReviewCount: 342,
  warranty: '3-Year / 36,000-Mile Nationwide Warranty',
  warrantyFull: '3-Year / 36,000-Mile Nationwide Parts & Labor Warranty',
  sameDayNote: 'Same-Day Service',
  loanerNote: 'Free Loaner Cars',

  serviceAreas: [
    'Columbus',
    'Dublin',
    'Westerville',
    'Worthington',
    'Powell',
    'Upper Arlington',
  ],
  reviewedAreasHeadline: 'Columbus, Dublin & Worthington',
  shuttleCoverage: 'Columbus & Dublin',
  mapLandmarks: {
    highwayLabel: 'I-270 Outerbelt',
    crossStreetLabel: 'Sawmill Rd',
    mainRoadLabel: 'W Dublin-Granville Rd (OH-161)',
  },
};

/** Derived convenience fields built automatically from SHOP_CONFIG */
export const SHOP_DERIVED = {
  cityState: `${SHOP_CONFIG.city}, ${SHOP_CONFIG.stateAbbr}`,
  cityStateFull: `${SHOP_CONFIG.city}, ${SHOP_CONFIG.stateName}`,
  cityStateZip: `${SHOP_CONFIG.city}, ${SHOP_CONFIG.stateAbbr} ${SHOP_CONFIG.zip}`,
  addressLine: `${SHOP_CONFIG.street}, ${SHOP_CONFIG.city}, ${SHOP_CONFIG.stateAbbr} ${SHOP_CONFIG.zip}`,
  ratingSummary: `${SHOP_CONFIG.ratingScore} ★ Google Rating (${SHOP_CONFIG.ratingCountDisplay} Reviews)`,
};
