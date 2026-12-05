import React from "react";
import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, Clock, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import AppointmentBookingForm from "@/components/AppointmentBookingForm";
import FAQSection from "@/components/FAQSection";

export const metadata: Metadata = {
  title:
    "Book Appointment | B★STAR Unisex Salon Battarahalli, TC Palya Main Road",
  description:
    "Book your hair, skin, grooming, nail, or bridal appointment at B★STAR Unisex Salon, Stylo Plaza Building, TC Palya Main Road, Battarahalli, Bengaluru. Request preferred timings online, via WhatsApp, or call +91 99029 49549.",
  alternates: {
    canonical: "https://bstarsalon.com/book",
  },
  openGraph: {
    title: "Book Appointment | B★STAR Unisex Salon Bengaluru",
    description:
      "Select your service, date, and preferred timing at B★STAR Unisex Salon, Battarahalli (Open Mon–Sun 9:00 AM – 9:00 PM).",
    url: "https://bstarsalon.com/book",
    type: "website",
    images: [
      {
        url: "https://bstarsalon.com/images/bstar-og-share.jpg",
        width: 1200,
        height: 630,
        alt: "Book Appointment at B★STAR Unisex Salon",
      },
    ],
  },
};

export default async function BookAppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const resolved = await searchParams;
  const preselectedService = resolved?.service || "";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bstarsalon.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Book Appointment",
        item: "https://bstarsalon.com/book",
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
      <section className="bg-[#F8F5F0] text-[#202020] pt-32 pb-14 md:pt-40 md:pb-16 border-b border-[#E9E1D7]">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
          <span className="editorial-kicker text-[#8E6D3B] block mb-3">
            Simple Salon Scheduling
          </span>
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Book Your Appointment
          </h1>
          <p className="text-base sm:text-xl text-[#55514B] max-w-2xl mt-5 leading-relaxed">
            Choose your service and preferred time below, message us directly on WhatsApp, or call our Stylo Plaza reception desk.
          </p>
        </div>
      </section>

      {/* Main Booking Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-8">
            <AppointmentBookingForm defaultService={preselectedService} />
          </div>

          {/* Direct Channels & Salon Assurance */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#EFE8DD] text-[#202020] rounded-3xl border border-[#DDD4C8] p-7 space-y-5 shadow-sm">
              <span className="editorial-kicker text-[#8E6D3B] block">
                Instant Direct Booking
              </span>
              <h2 className="font-serif text-3xl leading-snug">
                Prefer WhatsApp or a Quick Phone Call?
              </h2>
              <p className="text-sm text-[#55514B] leading-relaxed">
                Tap WhatsApp below to send a pre-filled message straight to our salon desk, or call to check immediate walk-in chair availability.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp +91 99029 49549</span>
                </a>

                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] py-3.5 px-5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D]" />
                  <span>Call {siteConfig.phone}</span>
                </a>

                <a
                  href={siteConfig.location.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#DDD4C8] bg-white hover:border-[#C5A46D] text-[#202020] py-3 px-5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#8E6D3B]" />
                  <span>Google Maps Directions</span>
                </a>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#E9E1D7] p-7 space-y-4 shadow-sm">
              <h3 className="font-serif text-2xl text-[#202020]">
                How Appointment Confirmation Works
              </h3>
              <ul className="space-y-3 text-sm text-[#55514B]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#8E6D3B] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#202020]">Genuine Confirmation Only:</strong> Your slot is confirmed once our salon team verifies stylist availability via WhatsApp or phone.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#8E6D3B] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#202020]">Daily Hours:</strong> Monday to Sunday, 9:00 AM to 9:00 PM.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#8E6D3B] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#202020]">Landmark:</strong> Stylo Plaza Building, above Krishna Sagar Hotel, next to Kanti Sweets, Anandapura Bus Stop, TC Palya Main Road.
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <FAQSection
        faqs={siteConfig.generalFaqs.slice(0, 4)}
        eyebrow="Before Your Appointment"
        heading="Booking & Visit Questions"
      />
    </div>
  );
}
