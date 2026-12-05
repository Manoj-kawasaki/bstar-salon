import React from "react";
import Link from "next/link";
import { Star, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import MotionReveal from "@/components/MotionReveal";

export default function ReviewsShowcase({
  limit,
  showViewAllLink = false,
}: {
  limit?: number;
  showViewAllLink?: boolean;
}) {
  const reviews = limit
    ? siteConfig.verifiedGoogleReviews.slice(0, limit)
    : siteConfig.verifiedGoogleReviews;

  return (
    <section className="py-20 md:py-28 bg-[#F8F5F0] text-[#202020] border-t border-[#E9E1D7]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 border-b border-[#E9E1D7] pb-10">
          <div className="max-w-2xl">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2.5">
              Genuine Client Feedback
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020] leading-[1.08]">
              Trusted on Google Business Profile
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] mt-3 leading-relaxed">
              Verbatim customer reviews published publicly on Google for B★STAR Unisex Salon, Stylo Plaza Building, TC Palya Main Road.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 bg-white rounded-2xl border border-[#E9E1D7] p-5 shadow-sm">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-4xl font-semibold text-[#202020]">
                  {siteConfig.googleReviewStats.rating}
                </span>
                <div className="flex items-center gap-0.5 text-[#C5A46D]" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4"
                      fill={i < 4 ? "#C5A46D" : "none"}
                    />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#55514B] mt-1">
                {siteConfig.googleReviewStats.reviewCount} Google Reviews •{" "}
                {siteConfig.googleReviewStats.auditedLabel}
              </p>
            </div>

            <a
              href={siteConfig.googleReviewStats.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="luxury-btn inline-flex items-center gap-1.5 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] shrink-0"
            >
              <span>View on Google</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A46D]" />
            </a>
          </div>
        </div>

        <MotionReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <article
              key={rev.id}
              data-reveal-item
              className="luxury-card bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-6 sm:p-7 flex flex-col justify-between shadow-sm"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8E6D3B] bg-[#F8F5F0] px-3 py-1 rounded-full">
                    {rev.serviceCategory}
                  </span>
                  <span className="text-[11px] text-[#55514B]">{rev.timeframe}</span>
                </div>
                <blockquote className="text-sm sm:text-base text-[#202020]/90 leading-relaxed">
                  &ldquo;{rev.quote}&rdquo;
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#E9E1D7]">
                <p className="font-serif text-xl text-[#202020] font-semibold">
                  {rev.reviewerName}
                </p>
                <p className="text-xs text-[#55514B] mt-0.5">{rev.reviewerMeta}</p>
              </footer>
            </article>
          ))}
        </MotionReveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <a
            href={siteConfig.googleReviewStats.googleWriteReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-white hover:border-[#C5A46D] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm"
          >
            <span>Leave a Review on Google</span>
            <ArrowUpRight className="w-4 h-4 text-[#8E6D3B]" />
          </a>

          {showViewAllLink && (
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B] hover:text-[#202020] transition-colors"
            >
              <span>Read More Customer Reviews →</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
