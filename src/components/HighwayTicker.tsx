import { SHOP_INFO } from '../data/shopData';

export function HighwayTicker() {
  const items = [
    `${SHOP_INFO.ratingScore}★ GOOGLE RATING (${SHOP_INFO.ratingCountDisplay} REVIEWS)`,
    SHOP_INFO.warranty.toUpperCase(),
    SHOP_INFO.sameDayNote.toUpperCase(),
    SHOP_INFO.loanerNote.toUpperCase(),
    'ASE MASTER TECHNICIANS',
    'DIGITAL PHOTO INSPECTIONS',
    `SERVING ${SHOP_INFO.cityState.toUpperCase()}`,
  ];

  return (
    <div
      className="highway-marquee overflow-hidden border-y-2 border-[#111315] bg-[#F5B700] py-3 text-[#111315]"
      aria-label="Shop highlights"
    >
      <div className="highway-marquee-track">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center gap-8 pr-8"
          >
            {items.map((text) => (
              <div
                key={`${copy}-${text}`}
                className="flex shrink-0 items-center gap-8"
              >
                <span className="font-display text-xl font-extrabold tracking-wide whitespace-nowrap sm:text-2xl">
                  {text}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-8 rounded-[1px] bg-[#111315]"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
