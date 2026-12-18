import { ArrowRight, Printer, Tag } from 'lucide-react';
import { SHOP_COUPONS, SHOP_INFO, type ShopCoupon } from '../data/shopData';

interface CouponsSectionProps {
  onClaimOffer: (coupon: ShopCoupon) => void;
}

const ACCENT_HEADERS = [
  'bg-[#E1251B] text-white',
  'bg-[#111315] text-[#F5B700]',
  'bg-[#006B54] text-white',
];

export function CouponsSection({ onClaimOffer }: CouponsSectionProps) {
  return (
    <section
      id="specials"
      aria-labelledby="specials-heading"
      className="border-y-2 border-[#111315] bg-[#F5B700] py-16 text-[#111315] sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b-2 border-[#111315] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#111315] uppercase">
              {SHOP_INFO.city} Pit-Pass Specials
            </p>
            <h2
              id="specials-heading"
              className="mt-2 font-display text-4xl font-black tracking-tight text-[#111315] uppercase sm:text-5xl"
              style={{ textWrap: 'balance', lineHeight: 0.96 }}
            >
              Coupons &amp; Current Shop Offers
            </h2>
            <p className="mt-3 text-base font-medium leading-relaxed text-[#111315]/85">
              Claim any voucher right on your phone or print it out to redeem at our {SHOP_INFO.corridorName} service desk.
            </p>
          </div>

          <p className="font-mono text-xs font-bold text-[#111315] uppercase">
            Valid on most makes · Mention code at drop-off
          </p>
        </div>

        {/* Perforated Highway Ticket-Stub Coupons */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SHOP_COUPONS.map((coupon, idx) => (
            <article
              key={coupon.id}
              className="road-card road-card-interactive relative flex flex-col justify-between overflow-hidden rounded-md bg-[#FCFBF8]"
            >
              {/* Side Cutout Ticket Notches */}
              <span className="ticket-notch-left hidden sm:block" aria-hidden="true" />
              <span className="ticket-notch-right hidden sm:block" aria-hidden="true" />

              {/* Bold Ticket Header */}
              <div
                className={`flex items-center justify-between border-b-2 border-[#111315] px-6 py-4 ${
                  ACCENT_HEADERS[idx % ACCENT_HEADERS.length]
                }`}
              >
                <span className="font-display text-4xl font-black tracking-tight uppercase tabular-nums leading-none">
                  {coupon.discountHeadline}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-current/40 px-2.5 py-1 font-mono text-xs font-bold tabular-nums">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{coupon.code}</span>
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-2xl font-black tracking-tight text-[#111315] uppercase leading-tight">
                    {coupon.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
                    {coupon.description}
                  </p>
                </div>

                <div className="mt-6 border-t-2 border-dashed border-stone-300 pt-4">
                  <p className="font-mono text-[11px] font-semibold text-stone-500 uppercase">
                    {coupon.validThrough}
                  </p>

                  <div className="mt-4 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onClaimOffer(coupon)}
                      className="btn-highway inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-[#111315] px-4 py-2 font-display text-lg font-extrabold tracking-wide text-[#F5B700] uppercase hover:bg-[#E1251B] hover:text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                    >
                      <span>Claim Offer</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onClaimOffer(coupon)}
                      aria-label={`Print ${coupon.discountHeadline} ${coupon.title} coupon`}
                      className="btn-highway inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-sm bg-white px-3 text-[#111315] hover:bg-[#F5B700] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111315]"
                    >
                      <Printer className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
