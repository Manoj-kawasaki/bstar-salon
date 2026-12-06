"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Calendar, Clock, MessageCircle, Phone, MapPin, CheckCircle2, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
  "05:00 PM",
  "05:30 PM",
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
];

interface AppointmentBookingFormProps {
  defaultService?: string;
  compact?: boolean;
}

export default function AppointmentBookingForm({
  defaultService = "",
  compact = false,
}: AppointmentBookingFormProps) {
  const [service, setService] = useState(defaultService);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");
  const [minDate, setMinDate] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [resultState, setResultState] = useState<{
    confirmedByBackend: boolean;
    salonNotified: boolean;
    requestRef: string;
    whatsappHandoffUrl: string;
  } | null>(null);

  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    setMinDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const groupedOptions = useMemo(() => {
    return siteConfig.priceMenuSections.map((section) => ({
      label: `${section.categoryLabel} — ${section.groupTitle}`,
      items: section.rows.map((row) => ({
        label: `${row.name} (${row.price}${row.secondaryPrice ? ` / ${row.secondaryPrice}` : ""})`,
        value: `${row.name} (${row.price})`,
      })),
    }));
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    try {
      // Direct POS appointment sync from booking submit handler
      fetch("https://pos.bstarsalon.com/api/v1/salon/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: phone,
          service_name: service,
          scheduled_start: `${date}T20:00:00+05:30`,
          notes,
          source: "WEBSITE",
        }),
      }).catch(() => {});

      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service,
          customerName,
          phone,
          date,
          time,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Please check all required fields.");
        setSubmitting(false);
        return;
      }

      setResultState({
        confirmedByBackend: Boolean(data.confirmedByBackend),
        salonNotified: Boolean(data.salonNotified),
        requestRef: data.requestRef,
        whatsappHandoffUrl: data.whatsappHandoffUrl,
      });
    } catch {
      setErrorMsg(
        "Network error while preparing your request. You can message us directly on WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-3xl border border-[#E9E1D7] shadow-sm p-6 sm:p-10">
      {resultState ? (
        <div className="space-y-6 py-4">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-[#202020] text-[#DFC69B] text-xs uppercase tracking-[0.18em] font-semibold">
            <CheckCircle2 className="w-4 h-4 text-[#C5A46D]" />
            <span>
              {resultState.confirmedByBackend
                ? "Appointment Confirmed"
                : "Appointment Enquiry Ready"}
            </span>
          </div>

          <h3 className="font-serif text-3xl sm:text-4xl text-[#202020]">
            {resultState.confirmedByBackend
              ? `Thank you, ${customerName}. Your slot is confirmed.`
              : `Thank you, ${customerName}. Complete your timing check with our salon desk.`}
          </h3>

          <p className="text-sm sm:text-base text-[#55514B] leading-relaxed">
            {resultState.confirmedByBackend
              ? `Your booking reference is ${resultState.requestRef}. We look forward to welcoming you at Stylo Plaza, TC Palya Main Road.`
              : resultState.salonNotified
              ? `Your preferred slot (${date} at ${time}) has been forwarded to our reception desk (Ref: ${resultState.requestRef}). Please await a call or WhatsApp reply from +91 99029 49549 to confirm chair availability, or tap below to chat directly on WhatsApp.`
              : `To ensure genuine availability without double-booking, appointments are confirmed directly by our salon reception on WhatsApp or phone. Tap below to send your pre-filled request (${service} on ${date} around ${time}) to B★STAR Salon.`}
          </p>

          <div className="bg-[#F8F5F0] rounded-2xl border border-[#E9E1D7] p-5 text-sm space-y-1.5">
            <p>
              <strong className="font-semibold text-[#202020]">Selected Service:</strong>{" "}
              {service}
            </p>
            <p>
              <strong className="font-semibold text-[#202020]">Preferred Date &amp; Time:</strong>{" "}
              {date} • {time}
            </p>
            <p>
              <strong className="font-semibold text-[#202020]">Customer:</strong>{" "}
              {customerName} ({phone})
            </p>
            {notes && (
              <p>
                <strong className="font-semibold text-[#202020]">Message:</strong> {notes}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
            <a
              href={resultState.whatsappHandoffUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#C5A46D]" />
              <span>Send Request on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4 text-[#C5A46D]" />
            </a>

            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E9E1D7] bg-[#F8F5F0] hover:border-[#C5A46D] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#8E6D3B]" />
              <span>Call {siteConfig.phone}</span>
            </a>

            <button
              type="button"
              onClick={() => setResultState(null)}
              className="inline-flex items-center justify-center px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#55514B] hover:text-[#202020] cursor-pointer"
            >
              Edit Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          <div className="border-b border-[#E9E1D7] pb-5">
            <span className="editorial-kicker text-[#8E6D3B] block mb-1.5">
              Appointment Request
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#202020]">
              Request Your Preferred Salon Slot
            </h3>
            <p className="text-sm text-[#55514B] mt-1.5">
              Open Monday to Sunday, 9:00 AM to 9:00 PM. Select your service and timing below, or connect directly on WhatsApp.
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-4 rounded-2xl bg-red-50 border border-red-300 text-red-900 text-sm"
            >
              {errorMsg}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Service Selection */}
            <div className="sm:col-span-2">
              <label
                htmlFor="booking-service"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mb-2"
              >
                Service Selection <span className="text-[#8E6D3B]">*</span>
              </label>
              <select
                id="booking-service"
                name="service"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-[#F8F5F0] border border-[#E9E1D7] text-sm text-[#202020] focus:outline-none focus:border-[#C5A46D]"
              >
                <option value="">Select a Hair, Skin, Grooming, Nail or Bridal Service</option>
                <option value="General Salon Consultation">
                  General Salon Consultation (Decide at Salon)
                </option>
                {groupedOptions.map((group) => (
                  <optgroup key={group.label} label={group.label}>
                    {group.items.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>

            {/* Customer Name */}
            <div>
              <label
                htmlFor="booking-name"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mb-2"
              >
                Your Name <span className="text-[#8E6D3B]">*</span>
              </label>
              <input
                id="booking-name"
                name="customerName"
                type="text"
                required
                autoComplete="name"
                placeholder="Enter your full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-[#F8F5F0] border border-[#E9E1D7] text-sm text-[#202020] placeholder:text-[#55514B]/60 focus:outline-none focus:border-[#C5A46D]"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="booking-phone"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mb-2"
              >
                Phone Number <span className="text-[#8E6D3B]">*</span>
              </label>
              <input
                id="booking-phone"
                name="phone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-[#F8F5F0] border border-[#E9E1D7] text-sm text-[#202020] placeholder:text-[#55514B]/60 focus:outline-none focus:border-[#C5A46D]"
              />
            </div>

            {/* Preferred Date */}
            <div>
              <label
                htmlFor="booking-date"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mb-2"
              >
                Preferred Date <span className="text-[#8E6D3B]">*</span>
              </label>
              <div className="relative">
                <input
                  id="booking-date"
                  name="date"
                  type="date"
                  required
                  min={minDate}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-12 px-4 rounded-xl bg-[#F8F5F0] border border-[#E9E1D7] text-sm text-[#202020] focus:outline-none focus:border-[#C5A46D]"
                />
              </div>
            </div>

            {/* Preferred Time */}
            <div>
              <label
                htmlFor="booking-time"
                className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mb-2"
              >
                Preferred Time (9 AM – 9 PM) <span className="text-[#8E6D3B]">*</span>
              </label>
              <select
                id="booking-time"
                name="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full h-12 px-4 rounded-xl bg-[#F8F5F0] border border-[#E9E1D7] text-sm text-[#202020] focus:outline-none focus:border-[#C5A46D]"
              >
                <option value="">Choose preferred time</option>
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>

            {/* Optional Message */}
            {!compact && (
              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-notes"
                  className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#202020] mb-2"
                >
                  Optional Message
                </label>
                <textarea
                  id="booking-notes"
                  name="notes"
                  rows={3}
                  placeholder="Hair length, bridal event date, stylist preference, or any questions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-4 rounded-xl bg-[#F8F5F0] border border-[#E9E1D7] text-sm text-[#202020] placeholder:text-[#55514B]/60 focus:outline-none focus:border-[#C5A46D]"
                />
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#202020] hover:bg-[#33302B] text-[#F8F5F0] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer disabled:opacity-60"
            >
              <Calendar className="w-4 h-4 text-[#C5A46D]" />
              <span>{submitting ? "Preparing Request..." : "Request Appointment"}</span>
            </button>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C5A46D] hover:bg-[#B89458] text-[#202020] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book via WhatsApp</span>
            </a>

            <a
              href={`tel:${siteConfig.phoneRaw}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E9E1D7] bg-[#F8F5F0] hover:border-[#C5A46D] text-[#202020] px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#8E6D3B]" />
              <span>Call {siteConfig.phone}</span>
            </a>
          </div>

          <div className="pt-3 border-t border-[#E9E1D7] flex flex-wrap items-center justify-between gap-3 text-xs text-[#55514B]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#8E6D3B]" />
              Timings confirmed directly by B★STAR reception (no automated fake slot locks).
            </span>
            <a
              href={siteConfig.location.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#202020] hover:text-[#8E6D3B]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#8E6D3B]" />
              <span>Google Maps Directions →</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
