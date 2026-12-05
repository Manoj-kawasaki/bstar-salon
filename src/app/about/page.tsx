import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Sparkles, Clock, MapPin, Star, Award, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import BookingCTA from "@/components/BookingCTA";

export const metadata: Metadata = {
  title: "About B★STAR Unisex Salon | Serving Battarahalli & TC Palya Since 2007",
  description:
    "Learn about B★STAR Unisex Salon at Stylo Plaza Building, TC Palya Main Road, Battarahalli, Bengaluru. Serving men, women, and families since 2007 with transparent pricing and hygienic salon care.",
  alternates: {
    canonical: "https://bstarsalon.com/about",
  },
  openGraph: {
    title: "About B★STAR Unisex Salon | Est. 2007 in Battarahalli, Bengaluru",
    description:
      "Personalised hair, skin, grooming, nail, and bridal care on TC Palya Main Road since 2007. Rated 4.4★ across 353 Google reviews.",
    url: "https://bstarsalon.com/about",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-salon-interior-enhanced.jpg",
        width: 906,
        height: 1023,
        alt: "Genuine interior of B★STAR Unisex Salon at Stylo Plaza, Battarahalli",
      },
    ],
  },
};

export default function AboutPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      { "@type": "ListItem", position: 2, name: "About B★STAR", item: "https://bstarsalon.com/about" },
    ],
  };

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Header */}
      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-16 md:pt-40 md:pb-20 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <span className="editorial-kicker text-[#8E6D3B] block mb-3">
            Our Story • Est. 2007
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            About B<span className="text-[#8E6D3B]">★</span>STAR Unisex Salon
          </h1>
          <p className="text-base sm:text-xl text-[#55514B] max-w-2xl mt-5 leading-relaxed">
            Nearly two decades of attentive hair, skin, grooming, and bridal care for the Battarahalli, Anandapura, TC Palya, and KR Puram community.
          </p>
        </div>
      </section>

      {/* Genuine Salon Story & Real Interior */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <figure className="bg-white rounded-3xl border border-[#E9E1D7] p-3 shadow-sm">
              <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/salon/salon-interior-real.jpg"
                  alt="Actual styling stations and mirrors inside B★STAR Unisex Salon at Stylo Plaza Building, TC Palya Main Road"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="pt-3 px-2 text-xs text-[#55514B]">
                Our first-floor salon floor at Stylo Plaza Building, overlooking TC Palya Main Road at Anandapura Bus Stop.
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="editorial-kicker text-[#8E6D3B] block">
              Rooted in Battarahalli Since 2007
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08]">
              Personalised Beauty &amp; Grooming Without Pretension
            </h2>
            <p className="text-base text-[#55514B] leading-relaxed">
              Founded in 2007 at Stylo Plaza Building on TC Palya Main Road—above Krishna Sagar Hotel and right next to Kanti Sweets—B★STAR Unisex Salon was built around a simple promise: combine skilled hair, skin, and bridal craft with warm hospitality and honest neighbourhood pricing.
            </p>
            <p className="text-base text-[#55514B] leading-relaxed">
              Whether a client steps in before work for a ₹200 men&apos;s haircut and relaxing head massage, books a weekend Keratin or HydraFacial session, or prepares with family for a wedding Muhurtham, our team focuses on listening carefully, maintaining clean tools and fresh linens, and delivering consistent results.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4">
              <div className="bg-white rounded-2xl border border-[#E9E1D7] p-6 shadow-sm">
                <ShieldCheck className="w-6 h-6 text-[#8E6D3B] mb-3" />
                <h3 className="font-serif text-2xl text-[#202020]">Hygiene First</h3>
                <p className="text-sm text-[#55514B] mt-2 leading-relaxed">
                  Sanitised scissors and clippers, clean washed towels, temperature-checked waxing, and well-maintained stations between every guest.
                </p>
              </div>

              <div className="bg-white rounded-2xl border border-[#E9E1D7] p-6 shadow-sm">
                <Sparkles className="w-6 h-6 text-[#8E6D3B] mb-3" />
                <h3 className="font-serif text-2xl text-[#202020]">Upfront Tariff Clarity</h3>
                <p className="text-sm text-[#55514B] mt-2 leading-relaxed">
                  Published rates for every haircut, facial, waxing tier, pedicure combo, and bridal package—so you never face surprise billing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Salon Commitments */}
      <section className="py-20 md:py-24 bg-white border-t border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mb-14">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2.5">
              Why Clients Return
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020]">
              What Defines a Visit to B<span className="text-[#8E6D3B]">★</span>STAR
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.whyChooseUs.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="bg-[#F8F5F0] rounded-3xl border border-[#E9E1D7] p-7 space-y-3"
              >
                <span className="font-serif text-2xl italic text-[#8E6D3B] block">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl text-[#202020]">{pillar.title}</h3>
                <p className="text-sm text-[#55514B] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privilege Membership & Prepaid Value Cards */}
      <section className="py-20 md:py-24 bg-[#EFE8DD] text-[#202020] border-b border-[#DDD4C8]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="editorial-kicker text-[#8E6D3B] block">
              Regular Client Benefits
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl leading-[1.08]">
              {siteConfig.membership.title}
            </h2>
            <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
              For families and regular visitors in East Bengaluru, our in-salon Membership and Prepaid Cards offer rewarding savings across hair, skin, grooming, and spa visits.
            </p>
            <ul className="space-y-2.5 text-sm text-[#202020] pt-2">
              {siteConfig.membership.privileges.map((priv) => (
                <li key={priv} className="flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>{priv}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#55514B] pt-1">
              {siteConfig.membership.disclaimer}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {siteConfig.membership.prepaid.map((card) => (
              <div
                key={card.pay}
                className="bg-white rounded-3xl border border-[#E9E1D7] p-7 space-y-3 shadow-sm"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold">
                  Prepaid Salon Card
                </span>
                <p className="font-serif text-4xl text-[#202020]">Pay {card.pay}</p>
                <p className="text-sm text-[#8E6D3B] font-semibold">Receive {card.get}</p>
                <p className="text-xs text-[#55514B] pt-2">
                  Enquire at our Stylo Plaza reception desk during your visit to activate.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Salon Facts Bar */}
      <section className="py-16 bg-[#F8F5F0]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-[#E9E1D7] p-6 flex items-start gap-4 shadow-sm">
            <MapPin className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                Address
              </h3>
              <p className="text-sm text-[#202020] mt-1.5 leading-relaxed">
                {siteConfig.location.fullAddress}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E9E1D7] p-6 flex items-start gap-4 shadow-sm">
            <Clock className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                Opening Hours
              </h3>
              <p className="text-sm text-[#202020] mt-1.5">{siteConfig.location.hours}</p>
              <Link
                href="/services"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E6D3B] mt-2 hover:underline"
              >
                <span>Browse Services &amp; Price Menu</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E9E1D7] p-6 flex items-start gap-4 shadow-sm">
            <Star className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                Google Rating
              </h3>
              <p className="text-sm text-[#202020] mt-1.5">
                {siteConfig.googleReviewStats.rating} out of 5 ({siteConfig.googleReviewStats.reviewCount} reviews on Google Business Profile)
              </p>
              <Link
                href="/reviews"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E6D3B] mt-2 hover:underline"
              >
                <span>Read Verbatim Reviews</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <BookingCTA />
    </div>
  );
}
