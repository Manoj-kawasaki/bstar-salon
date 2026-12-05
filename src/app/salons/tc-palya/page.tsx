import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock, Calendar, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import FAQSection from "@/components/FAQSection";
import BookingCTA from "@/components/BookingCTA";

export const metadata: Metadata = {
  title:
    "Salon in TC Palya Main Road & Anandapura | B★STAR Unisex Salon Bengaluru",
  description:
    "Located right at Anandapura Bus Stop on TC Palya Main Road (Stylo Plaza Building, above Krishna Sagar Hotel, next to Kanti Sweets). Book haircuts, balayage, keratin, HydraFacial, O3+ facials, grooming & bridal makeup.",
  alternates: {
    canonical: "https://bstarsalon.com/salons/tc-palya",
  },
  openGraph: {
    title: "Unisex Salon on TC Palya Main Road & Anandapura | B★STAR Salon",
    description:
      "Personalised hair, skin, grooming, nail, and bridal services on TC Palya Main Road at Anandapura Bus Stop. Open 9:00 AM – 9:00 PM daily.",
    url: "https://bstarsalon.com/salons/tc-palya",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-salon-interior-enhanced.jpg",
        width: 906,
        height: 1023,
        alt: "B★STAR Unisex Salon on TC Palya Main Road at Anandapura Bus Stop",
      },
    ],
  },
};

const TC_PALYA_FAQS = [
  {
    question: "How do I find B★STAR Salon on TC Palya Main Road and Anandapura?",
    answer:
      "B★STAR Unisex Salon is located right at Anandapura Bus Stop on TC Palya Main Road—on the first floor of No. 140, Stylo Plaza Building, directly above Krishna Sagar Hotel and next to Kanti Sweets.",
  },
  {
    question: "Which neighbourhoods along TC Palya Main Road visit B★STAR?",
    answer:
      "Clients regularly visit us from TC Palya, Anandapura, Battarahalli, KR Puram, Ramamurthy Nagar, NRI Layout, and Kalkere for haircuts, highlights, balayage, keratin, facials, pedicures, and bridal packages.",
  },
  {
    question: "Can I book an appointment via WhatsApp before arriving?",
    answer:
      "Yes. Message us on WhatsApp at +91 99029 49549 or use our Book Appointment page (/book) to share your preferred service and timing.",
  },
];

export default function TCPalyaSalonPage() {
  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      { "@type": "ListItem", position: 2, name: "TC Palya Main Road", item: "https://bstarsalon.com/salons/tc-palya" },
    ],
  };

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }}
      />

      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="editorial-kicker text-[#8E6D3B] block">
              TC Palya Main Road • Anandapura Bus Stop
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
              Unisex Hair, Skin &amp; Bridal Salon on TC Palya Main Road
            </h1>
            <p className="text-base sm:text-lg text-[#55514B] leading-relaxed max-w-2xl">
              Conveniently situated at Stylo Plaza Building right beside Anandapura Bus Stop and Kanti Sweets—welcoming guests from TC Palya, Anandapura, KR Puram, and Ramamurthy Nagar daily from 9:00 AM to 9:00 PM.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Calendar className="w-4 h-4 text-[#C5A46D]" />
                <span>Book Appointment</span>
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Salon</span>
              </a>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-white hover:border-[#C5A46D] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em]"
              >
                <Phone className="w-4 h-4 text-[#8E6D3B]" />
                <span>{siteConfig.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 relative aspect-[4/3.6] overflow-hidden rounded-3xl border border-[#E9E1D7] bg-white p-2 shadow-sm">
            <div className="relative w-full h-full overflow-hidden rounded-2xl">
              <Image
                src="/images/salon/service-colour-treatment.jpg"
                alt="Professional hair colour and styling at B★STAR Unisex Salon on TC Palya Main Road"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                className="bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] p-7 flex flex-col justify-between shadow-sm transition-colors"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                    Department {cat.number}
                  </span>
                  <h2 className="font-serif text-3xl text-[#202020] mt-1">{cat.title}</h2>
                  <p className="text-sm text-[#55514B] mt-2 leading-relaxed">{cat.shortDesc}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mt-6 pt-4 border-t border-[#E9E1D7]">
                  <span>Explore {cat.navTitle}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8E6D3B]" />
                </span>
              </Link>
            ))}

            <Link
              href="/products"
              className="bg-[#EFE8DD] text-[#202020] rounded-3xl border border-[#DDD4C8] p-7 flex flex-col justify-between shadow-sm"
            >
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                  In-Salon Haircare
                </span>
                <h2 className="font-serif text-3xl mt-1">Product Showcase</h2>
                <p className="text-sm text-[#55514B] mt-2 leading-relaxed">
                  Inspect Bio&apos;Keratin Premium Shampoo (300 ml) and Godrej Professional ProBio Honey Moisture Conditioner (110 ml).
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mt-6 pt-4 border-t border-[#DDD4C8]">
                <span>View Products</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#8E6D3B]" />
              </span>
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-[#E9E1D7] p-7 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B]">
                  TC Palya Main Road Landmark
                </h3>
                <p className="text-sm text-[#202020] mt-1 leading-relaxed">
                  {siteConfig.location.fullAddress}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5">
              <Clock className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B]">
                  Daily Hours
                </h3>
                <p className="text-sm text-[#202020] mt-1">{siteConfig.location.hours}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={TC_PALYA_FAQS}
        eyebrow="TC Palya & Anandapura Guide"
        heading="Visiting B★STAR on TC Palya Main Road"
      />

      <BookingCTA />
    </div>
  );
}
