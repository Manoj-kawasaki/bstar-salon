import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, MessageCircle, CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import FAQSection from "@/components/FAQSection";
import BookingCTA from "@/components/BookingCTA";
import MotionReveal from "@/components/MotionReveal";
import PricingTiersSection from "@/components/PricingTiersSection";

export function generateStaticParams() {
  return siteConfig.categories.map((category) => ({
    category: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = siteConfig.categories.find((c) => c.slug === slug);

  if (!category) {
    return { title: "Service Not Found | B★STAR Unisex Salon" };
  }

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: {
      canonical: `https://bstarsalon.com/services/${category.slug}`,
    },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      url: `https://bstarsalon.com/services/${category.slug}`,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: `https://bstarsalon.com${category.image}`,
          width: 1200,
          height: 800,
          alt: category.imageAlt,
        },
      ],
    },
  };
}

export default async function CategoryServicePage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const category = siteConfig.categories.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const matchingMenuGroups = siteConfig.priceMenuSections.filter(
    (section) => section.categorySlug === category.slug
  );
  const siblingCategories = siteConfig.categories.filter((c) => c.slug !== category.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services & Price Menu",
            item: "https://bstarsalon.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category.title,
            item: `https://bstarsalon.com/services/${category.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: `${category.title} at B★STAR Unisex Salon`,
        description: category.longDesc,
        provider: { "@id": "https://bstarsalon.com/#salon" },
        areaServed: [
          "Battarahalli",
          "Anandapura",
          "TC Palya Main Road",
          "KR Puram",
          "Hoodi",
          "Ramamurthy Nagar",
          "Bengaluru",
        ],
        url: `https://bstarsalon.com/services/${category.slug}`,
      },
    ],
  };

  return (
    <div className="bg-[#F8F5F0] text-[#202020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero Section */}
      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs text-[#55514B] flex items-center gap-2">
              <Link href="/" className="hover:text-[#8E6D3B]">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-[#8E6D3B]">
                Services &amp; Price Menu
              </Link>
              <span>/</span>
              <span className="text-[#8E6D3B] font-semibold">{category.title}</span>
            </nav>

            <span className="editorial-kicker text-[#8E6D3B] block">
              {category.heroEyebrow}
            </span>

            <h1 className="font-serif text-4xl sm:text-6xl leading-[1.06]">
              {category.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#55514B] leading-relaxed max-w-2xl">
              {category.longDesc}
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                href={`/book?service=${encodeURIComponent(category.title)}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <Calendar className="w-4 h-4 text-[#C5A46D]" />
                <span>Book {category.navTitle}</span>
              </Link>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Salon</span>
              </a>
              <a
                href={`tel:${siteConfig.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-white hover:border-[#C5A46D] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#8E6D3B]" />
                <span>{siteConfig.phone}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="luxury-card relative aspect-[4/3.4] overflow-hidden rounded-3xl border border-[#E9E1D7] bg-white p-2 shadow-sm">
              <div className="relative w-full h-full overflow-hidden rounded-2xl">
                <Image
                  src={category.image}
                  alt={category.imageAlt}
                  fill
                  priority
                  quality={95}
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Quick-Switcher Bar */}
      <nav
        aria-label="Service Categories"
        className="bg-white border-b border-[#E9E1D7]"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {siteConfig.categories.map((cat) => {
              const isCurrent = cat.slug === category.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/services/${cat.slug}`}
                  className={`rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    isCurrent
                      ? "bg-[#202020] border-[#202020] text-[#F8F5F0]"
                      : "bg-[#F8F5F0] border-[#E9E1D7] text-[#202020] hover:border-[#C5A46D]"
                  }`}
                >
                  {cat.navTitle}
                </Link>
              );
            })}
          </div>
          <Link
            href="/services-and-prices"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B] hover:text-[#202020] transition-colors"
          >
            View Full Price List →
          </Link>
        </div>
      </nav>

      {/* Editorial Context & 3-Step Salon Process */}
      <section className="py-16 md:py-24 bg-white border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-12">
          <div className="max-w-3xl">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2">
              How We Approach {category.title}
            </span>
            <p className="font-serif text-2xl sm:text-3xl text-[#202020] leading-snug">
              {category.editorialIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {category.consultationProcess.map((item) => (
              <div key={item.step} className="bg-[#F8F5F0] rounded-3xl border border-[#E9E1D7] p-6">
                <span className="font-serif italic text-2xl text-[#8E6D3B] block mb-2">
                  Step {item.step}
                </span>
                <h2 className="font-serif text-2xl text-[#202020]">{item.title}</h2>
                <p className="text-sm text-[#55514B] mt-2 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Treatments Breakdown */}
      <section id="occasion-makeup" className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-16">
          <div className="max-w-2xl">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2">
              Curated Treatments
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020]">
              {category.title} Offered at B<span className="text-[#8E6D3B]">★</span>STAR
            </h2>
          </div>

          <MotionReveal className="space-y-10">
            {category.services.map((service, index) => (
              <article
                key={service.id}
                data-reveal-item
                className="luxury-card group bg-white rounded-3xl border border-[#E9E1D7] hover:border-[#C5A46D] grid grid-cols-1 lg:grid-cols-12 overflow-hidden shadow-sm"
              >
                <div
                  className={`lg:col-span-5 relative aspect-[4/3] lg:aspect-auto min-h-[260px] overflow-hidden ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                        {service.duration ? `Approx. ${service.duration}` : category.title}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl text-[#202020]">
                      {service.name}
                    </h3>

                    <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
                      {service.description}
                    </p>

                    {service.highlights && (
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-[#202020]">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-[#8E6D3B] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#E9E1D7] flex flex-wrap items-center gap-4">
                    <Link
                      href={`/book?service=${encodeURIComponent(
                        `${service.name} (${service.priceInfo})`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                    >
                      <span>Book This Service</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#C5A46D]" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </MotionReveal>
        </div>
      </section>

      {/* Essential, Premium & Luxe Tier Comparison + Pricing Notes */}
      <PricingTiersSection
        categoryTitle={category.title}
        tiers={category.pricingTiers}
        conditions={category.pricingConditions}
      />

      {/* Link to Full Searchable Price Menu */}
      <section className="py-14 bg-[#EFE8DD] text-[#202020] border-t border-[#DDD4C8]">
        <div className="max-w-[1160px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <span className="editorial-kicker text-[#8E6D3B] block mb-1.5">
              Official Salon Ratecard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl">
              Looking for Exact {category.title} Prices?
            </h2>
            <p className="text-sm text-[#55514B] mt-1.5">
              View our complete searchable Price List for all Medium, Long &amp; Member rates.
            </p>
          </div>
          <Link
            href="/services"
            className="luxury-btn inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] shrink-0"
          >
            <span>Open Price List</span>
            <ArrowRight className="w-4 h-4 text-[#C5A46D]" />
          </Link>
        </div>
      </section>

      {/* Category FAQs */}
      <FAQSection
        faqs={category.faqs}
        eyebrow={`${category.title} Q&A`}
        heading={`Common Questions About ${category.title}`}
      />

      {/* Cross-Category Internal Links */}
      <section className="py-16 bg-white border-t border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <h2 className="font-serif text-3xl text-[#202020] mb-6">
            Explore Other B<span className="text-[#8E6D3B]">★</span>STAR Departments
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siblingCategories.map((sib) => (
              <Link
                key={sib.slug}
                href={`/services/${sib.slug}`}
                className="bg-[#F8F5F0] rounded-2xl border border-[#E9E1D7] hover:border-[#C5A46D] p-5 transition-colors"
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8E6D3B] font-semibold">
                  Department {sib.number}
                </span>
                <h3 className="font-serif text-2xl text-[#202020] mt-1">{sib.title}</h3>
                <p className="text-xs text-[#55514B] mt-1.5 line-clamp-2">{sib.shortDesc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </div>
  );
}
