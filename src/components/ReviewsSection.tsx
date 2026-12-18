import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, SHOP_INFO } from '../data/shopData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="concrete-surface py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b-2 border-[#111315] pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold tracking-wider text-[#E1251B] uppercase">
              Verified Local Drivers
            </p>
            <h2
              className="mt-2 font-display text-4xl font-black tracking-tight text-[#111315] uppercase sm:text-5xl"
              style={{ textWrap: 'balance', lineHeight: 0.96 }}
            >
              Trusted by Drivers Across {SHOP_INFO.reviewedAreasHeadline}
            </h2>
          </div>

          <div className="road-card inline-flex flex-col items-start rounded-sm bg-[#111315] px-5 py-3 text-white md:items-end">
            <div
              className="flex items-center gap-1"
              aria-label={`${SHOP_INFO.ratingScore} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="h-5 w-5 fill-[#F5B700] text-[#F5B700]"
                  aria-hidden="true"
                />
              ))}
              <span className="ml-2 font-display text-2xl font-black text-white tabular-nums">
                {SHOP_INFO.ratingScore} / 5.0
              </span>
            </div>
            <p className="mt-0.5 font-mono text-xs text-stone-300 tabular-nums">
              {SHOP_INFO.exactReviewCount} verified Google reviews
            </p>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CUSTOMER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="road-card road-card-interactive flex flex-col justify-between rounded-md bg-[#FCFBF8] p-6 sm:p-7"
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
                        className="h-4 w-4 fill-[#F5B700] text-[#F5B700]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs font-medium text-stone-500">
                    Google · {review.dateLabel}
                  </span>
                </div>

                <p className="mt-4 font-display text-lg font-extrabold tracking-wide text-[#E1251B] uppercase">
                  {review.servicePerformed}
                </p>

                <blockquote className="mt-2 text-base leading-relaxed text-stone-800">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t-2 border-dashed border-stone-300 pt-4 text-sm">
                <div>
                  <span className="font-display text-lg font-black text-[#111315] uppercase">
                    {review.author}
                  </span>
                  <span className="mx-2 text-stone-400" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-medium text-stone-600">{review.neighborhood}</span>
                </div>
                <span className="font-mono text-xs font-bold text-[#111315] tabular-nums">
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
