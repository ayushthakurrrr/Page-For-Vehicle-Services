import { ArrowRight, Printer, Tag } from 'lucide-react';
import { SHOP_COUPONS, SHOP_INFO, type ShopCoupon } from '../data/shopData';

interface CouponsSectionProps {
  onClaimOffer: (coupon: ShopCoupon) => void;
}

export function CouponsSection({ onClaimOffer }: CouponsSectionProps) {
  return (
    <section
      id="specials"
      aria-labelledby="specials-heading"
      className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#DC2626]">
              {SHOP_INFO.city} Service Specials
            </p>
            <h2
              id="specials-heading"
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Coupons &amp; Current Shop Offers
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Show a claimed offer on your phone at check-in or print a voucher to bring with you to our {SHOP_INFO.corridorName} shop.
            </p>
          </div>

          <p className="text-xs font-medium text-slate-500">
            Valid on most makes &amp; models · Mention code when booking
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SHOP_COUPONS.map((coupon) => (
            <article
              key={coupon.id}
              className="flex flex-col justify-between rounded-xl border-2 border-dashed border-slate-300 bg-white p-6 transition-colors duration-150 hover:border-[#0F172A]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-3xl font-extrabold tracking-tight text-[#DC2626] tabular-nums">
                    {coupon.discountHeadline}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F172A] tabular-nums">
                    <Tag className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                    <span>{coupon.code}</span>
                  </span>
                </div>

                <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                  {coupon.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {coupon.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-200 pt-4">
                <p className="text-xs text-slate-500">{coupon.validThrough}</p>

                <div className="mt-4 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onClaimOffer(coupon)}
                    className="inline-flex min-h-[42px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#DC2626] px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B91C1C] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                  >
                    <span>Claim Offer</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onClaimOffer(coupon)}
                    aria-label={`Print ${coupon.discountHeadline} ${coupon.title} coupon`}
                    className="inline-flex min-h-[42px] min-w-[42px] cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white px-3 text-slate-700 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                  >
                    <Printer className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
