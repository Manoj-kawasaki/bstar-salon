import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Clock, Navigation, CreditCard } from "lucide-react";
import { siteConfig } from "@/config/site";
import AppointmentBookingForm from "@/components/AppointmentBookingForm";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title:
    "Contact & Location | Stylo Plaza, TC Palya Main Road, Battarahalli | B★STAR Salon",
  description:
    "Find B★STAR Unisex Salon at No. 140, Stylo Plaza Building, above Krishna Sagar Hotel, next to Kanti Sweets, Anandapura Bus Stop, TC Palya Main Road, Battarahalli, Bengaluru 560036. Open Mon–Sun 9 AM – 9 PM. Call +91 99029 49549.",
  alternates: {
    canonical: "https://bstarsalon.com/contact",
  },
  openGraph: {
    title: "Contact & Location | B★STAR Unisex Salon Bengaluru",
    description:
      "Directions, landmarks, phone (+91 99029 49549), WhatsApp booking, and daily 9 AM – 9 PM opening hours for B★STAR Unisex Salon in Battarahalli.",
    url: "https://bstarsalon.com/contact",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-salon-interior-enhanced.jpg",
        width: 906,
        height: 1023,
        alt: "B★STAR Unisex Salon at Stylo Plaza, TC Palya Main Road, Battarahalli",
      },
    ],
  },
};

export default function ContactAndLocationPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Contact and Location",
        item: "https://bstarsalon.com/contact",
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
            Directions, Landmarks &amp; Salon Desk
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Contact &amp; Location
          </h1>
          <p className="text-base sm:text-xl text-[#55514B] max-w-2xl mt-5 leading-relaxed">
            Located right at Anandapura Bus Stop on TC Palya Main Road—above Krishna Sagar Hotel and next to Kanti Sweets in Battarahalli, Bengaluru.
          </p>
        </div>
      </section>

      {/* Contact Cards & Live Google Map */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl border border-[#E9E1D7] p-7 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                    Verified Business Address
                  </h2>
                  <p className="font-serif text-2xl sm:text-3xl text-[#202020] mt-1.5 leading-snug">
                    {siteConfig.location.fullAddress}
                  </p>
                  <p className="text-xs text-[#55514B] mt-2">
                    Landmarks: Above Krishna Sagar Hotel • Next to Kanti Sweets • Anandapura Bus Stop
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E9E1D7] pt-5 flex items-start gap-4">
                <Clock className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                    Opening Hours
                  </h2>
                  <p className="font-serif text-2xl text-[#202020] mt-1">
                    {siteConfig.location.hours}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E9E1D7] pt-5 flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                    Phone &amp; WhatsApp
                  </h2>
                  <p className="font-serif text-2xl text-[#202020] mt-1">
                    <a href={`tel:${siteConfig.phoneRaw}`} className="hover:text-[#8E6D3B]">
                      {siteConfig.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E9E1D7] pt-5 flex items-start gap-4">
                <CreditCard className="w-5 h-5 text-[#8E6D3B] shrink-0 mt-1" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8E6D3B]">
                    Payments Accepted
                  </h2>
                  <p className="text-sm text-[#55514B] mt-1">
                    {siteConfig.paymentsAndAmenities.payments.join(" • ")}
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={siteConfig.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <Navigation className="w-4 h-4 text-[#C5A46D]" />
                  <span>Get Google Maps Directions</span>
                </a>

                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>

                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E9E1D7] bg-[#F8F5F0] hover:border-[#C5A46D] text-[#202020] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#8E6D3B]" />
                  <span>Call Salon</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-[#E9E1D7] p-3 shadow-sm">
              <div className="relative aspect-[4/3.4] w-full overflow-hidden rounded-2xl bg-[#EFE8DD]">
                <iframe
                  title="Google Map for B★STAR Unisex Salon at Stylo Plaza Building, TC Palya Main Road, Battarahalli"
                  src={siteConfig.location.mapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surrounding Areas Genuinely Served */}
      <section
        id="neighborhoods"
        className="py-20 bg-white border-t border-b border-[#E9E1D7]"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 space-y-10">
          <div className="max-w-2xl">
            <span className="editorial-kicker text-[#8E6D3B] block mb-2">
              Local Neighbourhood Guide
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#202020]">
              Reaching Us from Surrounding East Bengaluru Areas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteConfig.coreServiceAreas.map((area) => (
              <div
                key={area.name}
                className="bg-[#F8F5F0] rounded-3xl border border-[#E9E1D7] p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8E6D3B]">
                    {area.pincode}
                  </span>
                  <h3 className="font-serif text-2xl text-[#202020] mt-1">
                    {area.name}
                  </h3>
                  <p className="text-xs font-medium text-[#202020]/80 mt-1">
                    {area.distanceNote}
                  </p>
                  <p className="text-sm text-[#55514B] mt-3 leading-relaxed">
                    {area.summary}
                  </p>
                </div>

                {area.href.startsWith("/salons/") && (
                  <Link
                    href={area.href}
                    className="inline-block mt-4 pt-3 border-t border-[#E9E1D7] text-xs font-semibold uppercase tracking-[0.16em] text-[#8E6D3B] hover:underline"
                  >
                    View {area.name} Guide →
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Contact / Appointment Form */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1080px] mx-auto px-6 lg:px-12">
          <AppointmentBookingForm />
        </div>
      </section>

      <FAQSection
        faqs={siteConfig.generalFaqs}
        eyebrow="Directions & Timings"
        heading="Location & Contact Questions"
      />
    </div>
  );
}
