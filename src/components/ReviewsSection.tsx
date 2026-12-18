import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, SHOP_INFO } from '../data/shopData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-b border-slate-200 bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#DC2626]">
              Verified Local Drivers
            </p>
            <h2
              className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Trusted by Drivers Across {SHOP_INFO.reviewedAreasHeadline}
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <div
              className="flex items-center gap-1.5"
              aria-label={`${SHOP_INFO.ratingScore} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-5 w-5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-1.5 font-display text-xl font-extrabold text-[#0F172A] tabular-nums">
                {SHOP_INFO.ratingScore} / 5.0
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600 tabular-nums">
              Based on {SHOP_INFO.exactReviewCount} verified Google reviews
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    Google Review · {review.dateLabel}
                  </span>
                </div>

                <p className="mt-4 text-sm font-semibold text-[#DC2626]">
                  {review.servicePerformed}
                </p>

                <blockquote className="mt-2.5 text-base leading-relaxed text-slate-700">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm">
                <div>
                  <span className="font-display font-bold text-[#0F172A]">
                    {review.author}
                  </span>
                  <span className="mx-2 text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-600">{review.neighborhood}</span>
                </div>
                <span className="text-xs font-medium text-slate-500 tabular-nums">
                  {review.vehicle}
                </span>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
