import { NextResponse } from "next/server";

const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN || "";
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || "";
const CLOUDZAP_API_URL = process.env.CLOUDZAP_API_URL || "";
const SALON_OWNER_PHONES = (process.env.SALON_OWNER_PHONES || "")
  .split(",")
  .map((p) => p.trim())
  .filter(Boolean);

function normalizePhone(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.length === 10) return `+91${digits}`;
  return `+${digits}`;
}

async function dispatchWhatsAppCloudNotification(
  recipientPhone: string,
  text: string
): Promise<boolean> {
  if (!WHATSAPP_ACCESS_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    return false;
  }

  const cleanPhone = recipientPhone.replace(/[^\d]/g, "");
  const url = `https://graph.facebook.com/v21.0/${WHATSAPP_PHONE_NUMBER_ID}/messages`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: cleanPhone,
        type: "text",
        text: { body: text },
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const customerName = String(body.customerName || "").trim();
    const phone = String(body.phone || "").trim();
    const service = String(body.service || "").trim();
    const date = String(body.date || "").trim();
    const time = String(body.time || "").trim();
    const notes = String(body.notes || "").trim();

    if (!customerName || !phone || !service || !date || !time) {
      return NextResponse.json(
        {
          error:
            "Please select a service and enter your name, phone number, preferred date, and preferred time.",
        },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    const normPhone = normalizePhone(phone);
    const requestRef = `BST-REQ-${Date.now().toString(36).toUpperCase()}`;

    let confirmedByBackend = false;

    // Live POS salon scheduling backend (https://pos.bstarsalon.com)
    const posBaseUrl = (CLOUDZAP_API_URL || "https://pos.bstarsalon.com").replace(/\/$/, "");
    try {
      const backendRes = await fetch(`${posBaseUrl}/api/v1/salon/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer_name: customerName,
          customer_phone: normPhone,
          service_name: service,
          scheduled_start: `${date}T20:00:00+05:30`,
          scheduled_date: date,
          scheduled_time: time,
          notes: notes ? `bstarsalon.com enquiry: ${notes}` : "bstarsalon.com enquiry",
          source: "WEBSITE",
        }),
      });
      if (backendRes.ok) {
        const data = await backendRes.json().catch(() => null);
        if (data && data.status === "CONFIRMED") {
          confirmedByBackend = true;
        }
      }
    } catch {
      confirmedByBackend = false;
    }

    // Optional owner alert if WhatsApp Cloud API env credentials are configured on server
    let salonNotified = false;
    if (SALON_OWNER_PHONES.length > 0 && WHATSAPP_ACCESS_TOKEN && WHATSAPP_PHONE_NUMBER_ID) {
      const ownerMsg =
        `New Appointment Enquiry (${requestRef})\n` +
        `Client: ${customerName}\n` +
        `Phone: ${normPhone}\n` +
        `Service: ${service}\n` +
        `Preferred Slot: ${date} at ${time}\n` +
        (notes ? `Message: ${notes}` : "");

      const results = await Promise.all(
        SALON_OWNER_PHONES.map((owner) =>
          dispatchWhatsAppCloudNotification(owner, ownerMsg)
        )
      );
      salonNotified = results.some(Boolean);
    }

    const whatsappText =
      `Hello B★STAR Salon, I would like to book an appointment. Please share the available timings.\n\n` +
      `• Service: ${service}\n` +
      `• Name: ${customerName}\n` +
      `• Phone: ${normPhone}\n` +
      `• Preferred Date: ${date}\n` +
      `• Preferred Time: ${time}` +
      (notes ? `\n• Message: ${notes}` : "");

    const whatsappHandoffUrl = `https://wa.me/919902949549?text=${encodeURIComponent(
      whatsappText
    )}`;

    return NextResponse.json({
      success: true,
      confirmedByBackend,
      salonNotified,
      requestRef,
      whatsappHandoffUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now. Please WhatsApp or call +91 99029 49549." },
      { status: 500 }
    );
  }
}
