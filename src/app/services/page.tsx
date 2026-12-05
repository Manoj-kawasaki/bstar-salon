import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import { siteConfig } from "@/config/site";
import PriceMenuExplorer from "@/components/PriceMenuExplorer";
import FAQSection from "@/components/FAQSection";
import BookingCTA from "@/components/BookingCTA";
import MotionReveal from "@/components/MotionReveal";

export const metadata: Metadata = {
  title:
    "Services & Price Menu | Hair, Skin, Grooming & Bridal Tariff | B★STAR Salon Bengaluru",
  description:
    "Official B★STAR Unisex Salon service and price menu in Battarahalli, TC Palya Main Road: Men's Haircut (₹200), Women's Haircut (₹550+), Global Colour (₹2,600+), Keratin (₹5,000), HydraFacial (₹4,000), O3+ Facial (₹3,000+), Mani-Pedi Combos (₹850+) & Bridal Packages (₹6,000–₹8,000).",
  alternates: {
    canonical: "https://bstarsalon.com/services",
  },
  openGraph: {
    title: "Services & Price Menu | B★STAR Unisex Salon Battarahalli, Bengaluru",
    description:
      "Transparent salon price list for Hair, Skin & Beauty, Men's Grooming, Nails & Spa, and Bridal Makeup at Stylo Plaza, TC Palya Main Road.",
    url: "https://bstarsalon.com/services",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-og-share.jpg",
        width: 1200,
        height: 630,
        alt: "B★STAR Unisex Salon Official Services and Price Menu",
      },
    ],
  },
};

export default function ServicesAndPriceMenuPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services and Price Menu",
        item: "https://bstarsalon.com/services",
      },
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
            Transparent Salon Tariff
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Services &amp; Official Price Menu
          </h1>
          <p className="text-base sm:text-xl text-[#55514B] max-w-2xl mt-5 leading-relaxed">
            Browse every service offered at B★STAR Unisex Salon—digitised directly from our official salon ratecard so you can review exact prices before you book.
          </p>
        </div>
      </section>

      {/* Five Core Service Departments */}
      <section className="py-16 md:py-20 bg-white border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <div className="mb-10">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2">
              5 Dedicated Salon Departments
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#202020]">
              Explore Services by Category
            </h2>
          </div>

          <MotionReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {siteConfig.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/services/${cat.slug}`}
                data-reveal-item
                className="luxury-card group bg-[#F8F5F0] rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] overflow-hidden flex flex-col shadow-sm"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    quality={95}
                    sizes="(max-width: 768px) 100vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                      {cat.number}
                    </span>
                    <h3 className="font-serif text-2xl text-[#202020] mt-1 group-hover:text-[#8E6D3B]">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-[#55514B] mt-2 leading-relaxed line-clamp-3">
                      {cat.shortDesc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#202020] mt-4 pt-3 border-t border-[#E9E1D7]">
                    <span>View Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#8E6D3B]" />
                  </span>
                </div>
              </Link>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Interactive Searchable & Filterable Price Menu */}
      <section id="price-list" className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <PriceMenuExplorer />
        </div>
      </section>

      {/* Membership & Prepaid Cards */}
      <section className="py-16 md:py-20 bg-[#EFE8DD] text-[#202020] border-t border-[#DDD4C8]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="editorial-kicker text-[#8E6D3B] block">
              Value Privileges
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Membership &amp; Prepaid Salon Cards
            </h2>
            <ul className="space-y-2 text-sm text-[#202020]">
              {siteConfig.membership.privileges.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#8E6D3B] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-[#55514B]">{siteConfig.membership.disclaimer}</p>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="luxury-card group relative aspect-[16/9] overflow-hidden rounded-3xl border border-[#C5A46D]/50 bg-[#141312] shadow-lg">
              <Image
                src="/images/salon/bstar-membership-card.jpg"
                alt="B★STAR Unisex Salon Premium Membership & Gold Coins"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover animate-membership-float transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {siteConfig.membership.prepaid.map((p) => (
                <div key={p.pay} className="luxury-card bg-white rounded-2xl border border-[#E9E1D7] hover:border-[#C5A46D] p-6 shadow-sm">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold">
                    Prepaid Option
                  </span>
                  <p className="font-serif text-3xl text-[#202020] mt-1">Pay {p.pay}</p>
                  <p className="text-sm text-[#8E6D3B] font-semibold mt-1">Get {p.get}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        faqs={siteConfig.generalFaqs}
        eyebrow="Pricing & Booking Guide"
        heading="Questions About Services & Prices"
      />

      <BookingCTA />
    </div>
  );
}
