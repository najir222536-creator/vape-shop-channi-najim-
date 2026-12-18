import { CheckCircle2, Star } from "lucide-react";
import { REVIEWS } from "@/data/catalog";

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="border-b border-zinc-800/80 bg-zinc-950 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-yellow-400">
            Reviews
          </p>
          <h2 className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-4xl">
            Loved across Chennai
          </h2>
          <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200">
            <span className="inline-flex items-center gap-0.5 text-yellow-400" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} className="h-3.5 w-3.5 fill-yellow-400" />
              ))}
            </span>
            <span className="font-extrabold text-white">5.0</span>
            <span className="text-zinc-500">•</span>
            <span className="text-zinc-300">Customer Delivery Feedback</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/90 p-5 transition hover:border-yellow-400/50"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="inline-flex items-center gap-0.5 text-yellow-400"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-yellow-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="rounded-lg border border-zinc-700 bg-zinc-950 px-2.5 py-1 text-[11px] font-semibold text-yellow-300">
                    {review.product}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm italic leading-relaxed text-zinc-300">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-zinc-800 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-400 text-xs font-black text-zinc-950">
                    {review.initial}
                  </div>
                  <div>
                    <p className="inline-flex items-center gap-1 text-sm font-bold text-white">
                      {review.author}
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-yellow-400"
                        aria-hidden="true"
                      />
                    </p>
                    <p className="text-[11px] text-zinc-400">
                      Verified Buyer • {review.location}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-zinc-500">
                  {review.timeAgo}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
