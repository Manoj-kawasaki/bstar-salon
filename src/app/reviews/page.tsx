import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Star, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import BookingCTA from "@/components/BookingCTA";

export const metadata: Metadata = {
  title:
    "Customer Reviews | 4.4★ Google Business Profile Feedback | B★STAR Salon Bengaluru",
  description:
    "Read genuine Google Business Profile customer reviews for B★STAR Unisex Salon in Battarahalli, TC Palya Main Road, Bengaluru (4.4★ across 353 Google reviews).",
  alternates: {
    canonical: "https://bstarsalon.com/reviews",
  },
  openGraph: {
    title: "Customer Reviews | B★STAR Unisex Salon Bengaluru",
    description:
      "Genuine Google reviews from real clients of B★STAR Unisex Salon at Stylo Plaza Building, TC Palya Main Road, Battarahalli.",
    url: "https://bstarsalon.com/reviews",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-og-share.jpg",
        width: 1200,
        height: 630,
        alt: "B★STAR Unisex Salon Customer Reviews",
      },
    ],
  },
};

const GBP_REVIEW_THEMES = [
  "Relaxing Head Massage",
  "Hair Spa & Wash",
  "Hair Colour & Highlights",
  "Keratin & Hair Straightening",
  "Men's Haircut & Beard Trim",
  "Fruit Cleanup & Facials",
  "Pedicure & Hygiene",
];

export default function CustomerReviewsPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Customer Reviews",
        item: "https://bstarsalon.com/reviews",
      },
    ],
  };

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero Header */}
      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-16 md:pt-40 md:pb-20 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="editorial-kicker text-[#8E6D3B] block">
              Verified Client Trust
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05]">
              Customer Reviews
            </h1>
            <p className="text-base sm:text-xl text-[#55514B] max-w-2xl leading-relaxed">
              Every review below is published publicly by real visitors on B★STAR Unisex Salon&apos;s Google Business Profile. We never display fabricated testimonials or unverified star counts.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border border-[#E9E1D7] p-7 sm:p-8 space-y-5 shadow-sm">
            <div className="flex items-baseline gap-4">
              <span className="font-serif text-6xl font-semibold text-[#202020]">
                {siteConfig.googleReviewStats.rating}
              </span>
              <div>
                <div className="flex items-center gap-1 text-[#C5A46D]" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5"
                      fill={i < 4 ? "#C5A46D" : "none"}
                    />
                  ))}
                </div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#55514B] mt-1.5">
                  Out of 5 • {siteConfig.googleReviewStats.reviewCount} Google Reviews
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={siteConfig.googleReviewStats.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Open Google Profile</span>
                <ArrowUpRight className="w-4 h-4 text-[#C5A46D]" />
              </a>
              <a
                href={siteConfig.googleReviewStats.googleWriteReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <span>Write a Google Review</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Most-Mentioned Topics on Google */}
      <section className="py-12 bg-white border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B] mr-2">
            Frequently Mentioned on Google:
          </span>
          {GBP_REVIEW_THEMES.map((topic) => (
            <span
              key={topic}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F8F5F0] border border-[#E9E1D7] px-3.5 py-1.5 text-xs font-medium text-[#202020]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#8E6D3B]" />
              <span>{topic}</span>
            </span>
          ))}
        </div>
      </section>

      {/* Verbatim Google Reviews Grid */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.verifiedGoogleReviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-white rounded-3xl border border-[#E9E1D7] p-7 flex flex-col justify-between shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8E6D3B] bg-[#F8F5F0] px-3 py-1 rounded-full">
                      {rev.serviceCategory}
                    </span>
                    <span className="text-[11px] text-[#55514B]">{rev.timeframe}</span>
                  </div>
                  <blockquote className="text-sm sm:text-base text-[#202020] leading-relaxed">
                    &ldquo;{rev.quote}&rdquo;
                  </blockquote>
                </div>

                <footer className="mt-6 pt-4 border-t border-[#E9E1D7]">
                  <p className="font-serif text-2xl text-[#202020] font-semibold">
                    {rev.reviewerName}
                  </p>
                  <p className="text-xs text-[#55514B] mt-0.5">{rev.reviewerMeta}</p>
                </footer>
              </article>
            ))}
          </div>

          {/* Link to Live Google Feed & Salon Review Helper */}
          <div className="mt-14 bg-white rounded-3xl border border-[#E9E1D7] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
            <div>
              <h2 className="font-serif text-3xl text-[#202020]">
                Visited B<span className="text-[#8E6D3B]">★</span>STAR Recently?
              </h2>
              <p className="text-sm text-[#55514B] mt-1.5 max-w-xl">
                Check the latest live review count directly on Google Search or share your honest feedback after your appointment.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={siteConfig.googleReviewStats.googleSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#202020] text-[#F8F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Check Live Google Listing ↗
              </a>
              <Link
                href="/review"
                className="rounded-full border border-[#E9E1D7] bg-[#F8F5F0] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em]"
              >
                Share Feedback Helper
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </div>
  );
}
