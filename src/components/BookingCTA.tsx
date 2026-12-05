import React from "react";
import Link from "next/link";
import { Calendar, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import MotionReveal from "@/components/MotionReveal";

export default function BookingCTA() {
  return (
    <section className="py-20 md:py-24 bg-[#EFE8DD] text-[#202020] border-t border-[#DDD4C8]">
      <MotionReveal className="max-w-5xl mx-auto px-6 lg:px-10 text-center space-y-6">
        <span data-reveal-item className="editorial-kicker text-[#8E6D3B] block">
          Plan Your Salon Visit
        </span>
        <h2
          data-reveal-item
          className="font-serif text-4xl sm:text-5xl md:text-6xl leading-[1.06] text-[#202020]"
        >
          Ready for Personalised Hair, Skin or Bridal Care?
        </h2>
        <p
          data-reveal-item
          className="text-sm sm:text-base text-[#55514B] max-w-2xl mx-auto leading-relaxed"
        >
          Visit us at Stylo Plaza Building, TC Palya Main Road, Battarahalli (9:00 AM – 9:00 PM daily), request a preferred timing online, or message our reception on WhatsApp.
        </p>

        <div
          data-reveal-item
          className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 pt-4"
        >
          <Link
            href="/book"
            className="luxury-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:shadow-md"
          >
            <Calendar className="w-4 h-4 text-[#C5A46D]" />
            <span>Book Appointment</span>
          </Link>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:shadow-md"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Booking</span>
          </a>

          <a
            href={`tel:${siteConfig.phoneRaw}`}
            className="luxury-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#DDD4C8] bg-white hover:border-[#C5A46D] text-[#202020] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] shadow-sm hover:shadow-md"
          >
            <Phone className="w-4 h-4 text-[#8E6D3B]" />
            <span>Call {siteConfig.phone}</span>
          </a>
        </div>
      </MotionReveal>
    </section>
  );
}
