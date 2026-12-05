export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  description: string;
  priceInfo: string;
  duration?: string;
  highlights?: string[];
  image: string;
  imageAlt: string;
}

export interface PriceRow {
  name: string;
  price: string;
  secondaryPrice?: string;
  note?: string;
}

export interface PriceTableGroup {
  id: string;
  categorySlug: "hair" | "skin" | "makeup" | "grooming" | "nails" | "bridal";
  categoryLabel: string;
  groupTitle: string;
  priceColumnLabel?: string;
  secondaryColumnLabel?: string;
  memberPrivilege?: string;
  rows: PriceRow[];
}

export interface PricingTierOption {
  level: "ESSENTIAL" | "PREMIUM" | "LUXE";
  tagline: string;
  priceRange: string;
  description: string;
  inclusions: { name: string; price: string }[];
  note?: string;
}

export interface ServiceCategory {
  id: string;
  slug: "hair" | "skin" | "makeup" | "grooming" | "nails" | "bridal";
  number: string;
  title: string;
  navTitle: string;
  seoTitle: string;
  seoDescription: string;
  heroEyebrow: string;
  heroHeadline: string;
  shortDesc: string;
  longDesc: string;
  editorialIntro: string;
  consultationProcess: { step: string; title: string; detail: string }[];
  image: string;
  imageAlt: string;
  services: ServiceItem[];
  pricingTiers?: PricingTierOption[];
  pricingConditions?: string[];
  faqs: { question: string; answer: string }[];
}

export interface SalonProduct {
  id: string;
  brand: string;
  name: string;
  subtitle: string;
  size: string;
  frontImage: string;
  frontAlt: string;
  backImage: string;
  backAlt: string;
  salonUsageNote: string;
  bottleTone: "crimson" | "honey";
}

export interface VerifiedGoogleReview {
  id: string;
  reviewerName: string;
  reviewerMeta: string;
  timeframe: string;
  serviceCategory: string;
  quote: string;
  ownerReply?: string;
}

const WHATSAPP_PREFILLED_MESSAGE =
  "Hello B★STAR Salon, I would like to book an appointment. Please share the available timings.";

export function buildWhatsAppBookingUrl(customMessage?: string): string {
  const message = customMessage || WHATSAPP_PREFILLED_MESSAGE;
  return `https://wa.me/919902949549?text=${encodeURIComponent(message)}`;
}

export const siteConfig = {
  name: "B★STAR Unisex Salon",
  legalName: "B★STAR UNISEX SALON",
  shortName: "B★STAR Unisex Salon",
  tagline: "Personalised Hair, Skin, Bridal & Grooming Care in Battarahalli, Bengaluru",
  description:
    "Established in 2007 at Stylo Plaza Building, TC Palya Main Road, Battarahalli, Bengaluru 560036. Explore transparent prices for haircuts, balayage, keratin, HydraFacial, O3+ treatments, men's grooming, nails, and bridal makeup.",
  url: "https://bstarsalon.com",
  bookingUrl: "/book",
  phone: "+91 99029 49549",
  phoneLocal: "099029 49549",
  phoneRaw: "+919902949549",
  phoneDisplay: "+91 99029 49549",
  whatsappBaseUrl: "https://wa.me/919902949549",
  whatsappDefaultMessage: WHATSAPP_PREFILLED_MESSAGE,
  whatsappUrl: buildWhatsAppBookingUrl(),
  foundingYear: 2007,
  googleReviewStats: {
    rating: 4.4,
    reviewCount: 353,
    ratingMax: 5.0,
    auditedLabel: "Verified on Google Business Profile",
    googleReviewUrl: "https://www.google.com/maps?cid=16646599397714059580",
    googleSearchUrl: "https://www.google.com/search?q=bstar+salon",
    googleWriteReviewUrl:
      "https://search.google.com/local/writereview?placeid=ChIJQwX9_hQRrjsRPGH6avSZBOc",
    reviewAssistantUrl: "/review",
  },
  socialLinks: {
    instagram: "https://www.instagram.com/bstarsalon/",
    googleMaps: "https://www.google.com/maps?cid=16646599397714059580",
  },
  location: {
    name: "B★STAR Unisex Salon",
    building: "No. 140, Stylo Plaza Building",
    landmark: "Above Krishna Sagar Hotel, Anandapura",
    street: "TC Palya Main Road",
    area: "Battarahalli",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560036",
    fullAddress:
      "No. 140, Stylo Plaza Building, TC Palya Main Road, Above Krishna Sagar Hotel, Anandapura, Bengaluru, Karnataka 560036",
    hours: "Monday to Sunday, 9:00 AM to 9:00 PM",
    hoursShort: "Mon–Sun: 9:00 AM – 9:00 PM",
    days: "Monday to Sunday",
    opens: "09:00",
    closes: "21:00",
    latitude: 13.0226386,
    longitude: 77.6892602,
    plusCode: "2MFQ+3P Bengaluru, Karnataka",
    mapsUrl: "https://www.google.com/maps?cid=16646599397714059580",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=B%E2%98%85STAR+Unisex+Salon%2C+Stylo+Plaza+Building%2C+TC+Palya+Main+Road%2C+Battarahalli%2C+Bengaluru+560036&destination_place_id=ChIJQwX9_hQRrjsRPGH6avSZBOc",
    mapsEmbedUrl:
      "https://maps.google.com/maps?cid=16646599397714059580&z=17&output=embed",
  },
  paymentsAndAmenities: {
    payments: [
      "Cash",
      "UPI (Google Pay / PhonePe)",
      "Credit & Debit Cards",
      "NFC Mobile Payments",
    ],
    amenities: [
      "Air-Conditioned Salon Floor",
      "Hygienic Sterilised Tools & Clean Towels",
      "Men, Women & Kids Welcome",
      "Convenient Landmark Access at Anandapura Bus Stop",
    ],
  },
  membership: {
    title: "B★STAR Privilege Membership & Prepaid Cards",
    description:
      "Published salon membership and prepaid value options from our official in-salon ratecard.",
    prepaid: [
      { pay: "₹5,000", get: "₹7,000 worth of salon services*" },
      { pay: "₹10,000", get: "₹15,000 worth of salon services*" },
    ],
    privileges: [
      "15% discount across salon services*",
      "50% discount during your Birthday Month*",
      "50% discount during your Wedding Anniversary Month*",
    ],
    disclaimer: "*Terms apply as per in-salon membership card guidelines.",
  },
  areasServed: [
    "Battarahalli",
    "Anandapura",
    "TC Palya Main Road",
    "KR Puram (Krishnarajapura)",
    "Ramamurthy Nagar",
    "NRI Layout",
    "Medahalli",
    "Kalkere",
  ],
  coreServiceAreas: [
    {
      name: "Battarahalli",
      pincode: "560036",
      distanceNote: "Located directly in Battarahalli at Stylo Plaza Building",
      summary:
        "Clients across Battarahalli walk or drive minutes to our first-floor studio above Krishna Sagar Hotel for family haircuts, keratin smoothing, facials, and bridal prep.",
      href: "/salons/battarahalli",
    },
    {
      name: "Anandapura",
      pincode: "560036",
      distanceNote: "Right at Anandapura Bus Stop, next to Kanti Sweets",
      summary:
        "Situated right beside Anandapura Bus Stop and Kanti Sweets, making quick weekday trims, threading, cleanups, and relaxing head massages effortless.",
      href: "/contact#neighborhoods",
    },
    {
      name: "TC Palya",
      pincode: "560036 / 560016",
      distanceNote: "On TC Palya Main Road corridor",
      summary:
        "Serving residents along Thambu Chetty Palya Main Road since 2007 with ammonia-free hair colouring, highlights, balayage, O3+ facials, and spa pedicures.",
      href: "/salons/tc-palya",
    },
    {
      name: "KR Puram",
      pincode: "560036",
      distanceNote: "Easy access from Old Madras Road & KR Puram",
      summary:
        "A trusted unisex salon choice near KR Puram for weekend HydraFacials, keratin treatments, men's beard styling, and complete wedding makeup packages.",
      href: "/contact#neighborhoods",
    },
  ],
  navigation: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    {
      title: "Services & Prices",
      href: "/services-and-prices",
      children: [
        { title: "Hair Services", href: "/services/hair" },
        { title: "Skin & Beauty", href: "/services/skin" },
        { title: "Makeup", href: "/services/makeup" },
        { title: "Nails & Spa", href: "/services/nails" },
        { title: "Bridal & Packages", href: "/services/bridal" },
        { title: "Men's Grooming", href: "/services/grooming" },
        { title: "Full Services & Price List", href: "/services-and-prices" },
      ],
    },
    { title: "Price List", href: "/services-and-prices" },
    { title: "Products", href: "/products" },
    { title: "Gallery", href: "/gallery" },
    { title: "Reviews", href: "/reviews" },
    { title: "Contact", href: "/contact" },
  ],
  allPagesList: [
    { title: "Homepage", href: "/" },
    { title: "About B★STAR", href: "/about" },
    { title: "Hair Services", href: "/services/hair" },
    { title: "Skin and Beauty Services", href: "/services/skin" },
    { title: "Makeup Services", href: "/services/makeup" },
    { title: "Men's Grooming", href: "/services/grooming" },
    { title: "Nails and Spa", href: "/services/nails" },
    { title: "Bridal and Makeup", href: "/services/bridal" },
    { title: "Services & Prices Catalogue", href: "/services-and-prices" },
    { title: "Services and Price Menu", href: "/services" },
    { title: "Product Showcase", href: "/products" },
    { title: "Gallery", href: "/gallery" },
    { title: "Customer Reviews", href: "/reviews" },
    { title: "Book Appointment", href: "/book" },
    { title: "Contact and Location", href: "/contact" },
  ],
  salonProducts: [
    {
      id: "biokeratin-premium-shampoo",
      brand: "Bio'Keratin",
      name: "Bio'Keratin Premium Shampoo",
      subtitle: "Keratin & Argan Oil",
      size: "300 ml",
      frontImage: "/images/products/biokeratin-shampoo-front.jpg",
      frontAlt:
        "Front packaging of Bio'Keratin Premium Shampoo Enriched with Keratin & Argan Oil 300 ml at B★STAR Unisex Salon",
      backImage: "/images/products/biokeratin-shampoo-back.jpg",
      backAlt:
        "Back packaging label of Bio'Keratin Premium Shampoo 300 ml displayed at B★STAR Unisex Salon",
      salonUsageNote:
        "Featured in our salon wash and haircare showcase. Please speak with our stylists during your visit for in-salon haircare guidance.",
      bottleTone: "crimson" as const,
    },
    {
      id: "godrej-probio-honey-moisture",
      brand: "Godrej Professional",
      name: "Godrej Professional ProBio Honey Moisture Leave-In Spray Conditioner",
      subtitle: "Moisturizing Spray Conditioner • Normal to Dry Hair",
      size: "110 ml",
      frontImage: "/images/products/probio-honey-front.jpg",
      frontAlt:
        "Front packaging of Godrej Professional ProBio Honey Moisture Leave-In Spray Conditioner 110 ml at B★STAR Unisex Salon",
      backImage: "/images/products/probio-honey-back.jpg",
      backAlt:
        "Back packaging label of Godrej Professional ProBio Honey Moisture Leave-In Spray Conditioner 110 ml at B★STAR Unisex Salon",
      salonUsageNote:
        "Featured in our professional post-wash conditioning and styling care showcase. Ask our salon desk if you have questions during your appointment.",
      bottleTone: "honey" as const,
    },
  ] as SalonProduct[],
  verifiedGoogleReviews: [
    {
      id: "rev-stella-nancy",
      reviewerName: "Stella Nancy",
      reviewerMeta: "Google Review • Haircut, Hairstyling & Balayage",
      timeframe: "Recent client review on Google",
      serviceCategory: "Hair Colour & Highlights",
      quote:
        "Just wanted share my experience i have got my hair highlighted at Bstar and it has turned out really beautiful. I've been getting so many compliments from everyone! Vinay has done an amazing job, and I'm completely satisfied with the result.",
      ownerReply: "Thank you mam",
    },
    {
      id: "rev-raj-bg",
      reviewerName: "Raj BG",
      reviewerMeta: "Google Local Guide • 15 reviews",
      timeframe: "Recent client review on Google",
      serviceCategory: "Men's Grooming & Pedicure",
      quote:
        "Had a great experience at Bstar Salon. Got a haircut, beard grooming, head massage, and pedicure — everything was done really well and the experience was very relaxing. A special thanks to Vinay and Sujatha for their excellent service and professionalism.",
    },
    {
      id: "rev-ranjitha",
      reviewerName: "Ranjitha H N",
      reviewerMeta: "Google Review • Facial & Waxing",
      timeframe: "Recent client review on Google",
      serviceCategory: "Skin & Beauty",
      quote:
        "I recently visited B-Star Unisex Salon for a facial and wax. Nikitha did a fantastic job with both services; her technique was gentle and professional. I am totally satisfied with the results and the glow after the facial.",
    },
    {
      id: "rev-raj-shekar",
      reviewerName: "Raj shekar",
      reviewerMeta: "Google Review • Battarahalli",
      timeframe: "Recent client review on Google",
      serviceCategory: "Men's Haircut & Beard",
      quote:
        "Got my hair cut and beard shaped here today. Really polite staff, clean tools, and great attention to detail. Definitely my go-to salon in Battarahalli.",
      ownerReply: "Thank you sir",
    },
    {
      id: "rev-moni-chinnu",
      reviewerName: "Moni Chinnu",
      reviewerMeta: "Google Review • 6 reviews",
      timeframe: "Recent client review on Google",
      serviceCategory: "Cleanup & Skin Care",
      quote:
        "Visited for a fruit cleanup and blackhead removal. Very gentle hands, clean towels, and a peaceful environment. Left feeling completely refreshed.",
      ownerReply: "Thank you mam",
    },
    {
      id: "rev-bharath-simha",
      reviewerName: "Bharath Simha",
      reviewerMeta: "Google Review • 3 reviews",
      timeframe: "Recent client review on Google",
      serviceCategory: "Haircut & Head Massage",
      quote:
        "Came for a quick haircut before work and had a great experience. The stylist was skilled and the head massage after hair wash was so relaxing.",
      ownerReply: "Thank you",
    },
    {
      id: "rev-anthony-vincent",
      reviewerName: "Anthony Vincent",
      reviewerMeta: "Google Review • Fade & Beard Trim",
      timeframe: "Recent client review on Google",
      serviceCategory: "Men's Grooming",
      quote:
        "I came in for a haircut and beard trim at B★STAR Unisex Salon. The stylist listened carefully to how I wanted my fade, the salon was very clean, and the pricing was very reasonable.",
      ownerReply: "Thank you sir",
    },
    {
      id: "rev-raghu-gowda",
      reviewerName: "Raghu gowda",
      reviewerMeta: "Google Review • 3 reviews",
      timeframe: "Recent client review on Google",
      serviceCategory: "Head Massage & Wash",
      quote:
        "I had a great experience at the salon. The head massage was extremely relaxing, and the staff nikitha was professional and attentive throughout the service. The head wash was thorough and refreshing, leaving my hair feeling clean, soft, and revitalized.",
    },
    {
      id: "rev-sharmila-albert",
      reviewerName: "sharmila albert",
      reviewerMeta: "Google Review • Regular Client",
      timeframe: "Client review on Google",
      serviceCategory: "Hair & Pedicure",
      quote:
        "Have been visiting bstar from past 2years and highly recommend everyone to try the hair service with Vinay and 100 percent proper pedicure service with Nikitha.. BStar is the best saloon in T.C palya with reasonable price.",
    },
  ] as VerifiedGoogleReview[],
 categories: [
 {
 id: "hair",
 slug: "hair",
 number: "01",
 title: "Hair Services",
 navTitle: "Hair Services",
 seoTitle:
 "Hair Services in Battarahalli & TC Palya | Haircut, Balayage & Keratin | B★STAR Salon",
 seoDescription:
 "Book expert haircuts, global hair colouring, highlights, balayage, keratin treatment, smoothening, hair botox, and hair spa at B★STAR Unisex Salon, Battarahalli, Bengaluru.",
 heroEyebrow: "Hair Architecture • Colour • Texture Care",
 heroHeadline: "Precision Haircuts, Dimensional Colour & Frizz-Free Smoothing",
 shortDesc:
 "Haircuts & styling, ammonia-free hair colouring, highlights, balayage, keratin treatments, hair smoothening, hair botox, and restorative scalp spa.",
 longDesc:
 "Whether you are coming in for a clean layer trim, radiant grey-blending root touch-up, custom hand-painted balayage, or humidity-shielding keratin and smoothening, every hair appointment at B★STAR begins with an honest texture and face-shape consultation.",
 editorialIntro:
 "Bengaluru's hard water and shifting weather demand thoughtful hair care. At our Stylo Plaza salon on TC Palya Main Road, our senior stylists pair clean sectioning and heat discipline with transparent Medium and Long hair pricing—so you know every detail before your service begins.",
 consultationProcess: [
 {
 step: "01",
 title: "Texture & Porosity Check",
 detail:
 "Your stylist assesses natural wave pattern, previous colour or chemical history, and scalp sensitivity before recommending a cut, colour, or smoothing formula.",
 },
 {
 step: "02",
 title: "Upfront Length-Based Tariff",
 detail:
 "We confirm exact Medium or Long hair pricing from our salon menu prior to mixing colour, highlights, keratin, or smoothening treatments.",
 },
 {
 step: "03",
 title: "Salon Wash & Aftercare Guidance",
 detail:
 "Every cut and treatment concludes with a thorough salon wash, precision finish, and practical home maintenance tips.",
 },
 ],
 image: "/images/salon/service-colour-treatment.jpg",
 imageAlt: "Dimensional balayage waves and precision haircut at B★STAR Unisex Salon Bengaluru",
 services: [
 {
 id: "haircuts-and-styling",
 name: "Haircuts & Styling",
 category: "hair",
 description:
 "Tailored haircuts and thermal styling for women and kids: Fringe Cut, Kids Hair Cut, Hair Wash & Plain Dry, Basic Hair Cut, Layer Cut Trim, Change of Hair Style, Wash & Blow Dry, Tongs/Hot Rollers, and Crimping/Ironing.",
 priceInfo: "",
 duration: "30–60 mins",
 highlights: [
 "Face-framing layer cuts & complete style transformations",
 "Salon wash, blow-dry, tong waves & sleek ironing",
 "Gentle kids haircuts in a welcoming family setting",
 ],
 image: "/images/salon/hair-layered-cut.jpg",
 imageAlt: "Feathered layered haircut and volume blowout at B★STAR Salon",
 },
 {
 id: "hair-colouring",
 name: "Hair Colouring (Classic & Ammonia-Free)",
 category: "hair",
 description:
 "Rich, even tone and 100% grey coverage: Root Touch Up, Ammonia-Free Root Touch Up, Global Color, Ammonia-Free Global Color, and Fashion Color shades.",
 priceInfo: "",
 duration: "75–150 mins",
 highlights: [
 "Both classic & gentle ammonia-free formulations",
 "Seamless root regrowth blending & full global shades",
 "Expressive fashion tones tailored to Indian skin undertones",
 ],
 image: "/images/salon/service-colour-treatment.jpg",
 imageAlt: "Luminous global hair colouring at B★STAR Unisex Salon Battarahalli",
 },
 {
 id: "highlights-and-balayage",
 name: "Highlights & Custom Balayage",
 category: "hair",
 description:
 "Multi-tonal placement from subtle sun-kissed ribbons to full-head luminosity: Individual Streaks, Crown Highlights, Global Highlights, and bespoke hand-painted Balayage blends.",
 priceInfo: "/streak •+",
 duration: "120–180 mins",
 highlights: [
 "Soft root melt for low-maintenance grow-out",
 "Crown highlights, full-head foil work & custom balayage",
 "Tone-balanced glossing for natural dimension",
 ],
 image: "/images/salon/hair-balayage-waves.jpg",
 imageAlt: "Custom highlights and balayage colour artistry at B★STAR Salon",
 },
 {
 id: "keratin-smoothening-botox",
 name: "Keratin Treatments, Hair Smoothening & Hair Botox",
 category: "hair",
 description:
 "Long-lasting frizz control and structural smoothing: Keratin Treatment, Smooth Shine, Smooth Straight hair smoothening, Re-Bonding, Regrowth Touch Up, and restorative Hair Botox therapy.",
 priceInfo: "",
 duration: "150–240 mins",
 highlights: [
 "Keratin & Hair Botox for silky softness and frizz repair",
 "Smooth Straight & Re-Bonding for sleek straight alignment",
 "Dedicated regrowth touch-up option for returning clients",
 ],
 image: "/images/salon/service-hair-smoothening.jpg",
 imageAlt: "Sleek keratin hair smoothening finish at B★STAR Unisex Salon",
 },
 {
 id: "hair-spa-scalp-care",
 name: "Hair Spa & Scalp Care Rituals",
 category: "hair",
 description:
 "Targeted nourishment for dry lengths and stressed scalps: Relaxing Head Massage, Classic Hair Spa, Deep Conditioning, Dandruff Scalp Treatment, Moisture or Repair Spa, Hair Fall or Dandruff Treatment, and Keratin Spa.",
 priceInfo: "",
 duration: "45–75 mins",
 highlights: [
 "Anti-dandruff scalp detox & hair-fall strengthening care",
 "Deep moisture & protein-rich Keratin Hair Spa",
 "Calming acupressure head massage included",
 ],
 image: "/images/salon/hair-spa-wash.jpg",
 imageAlt: "Nourishing hair spa and scalp treatment at B★STAR Salon",
 },
 ],
 pricingTiers: [
 {
 level: "ESSENTIAL",
 tagline: "Everyday Cuts, Wash & Classic Care",
 priceRange: "",
 description:
 "Essential haircuts, blow-dry styling, classic root touch-up, and everyday scalp care.",
 inclusions: [
 { name: "Fringe Cut / Kids Hair Cut", price: " /" },
 { name: "Basic Hair Cut / Layer Cut Trim", price: " /" },
 { name: "Root Touch Up (Medium / Long)", price: " /" },
 { name: "Classic Hair Spa (Medium / Long)", price: " /" },
 ],
 note: "All-in-salon wash & dry included with cuts.",
 },
 {
 level: "PREMIUM",
 tagline: "Ammonia-Free Colour, Highlights & Repair",
 priceRange: "",
 description:
 "Gentle ammonia-free colour, dimensional crown or global highlights, and intensive repair spa.",
 inclusions: [
 { name: "Ammonia-Free Global Color (Medium / Long)", price: " /" },
 { name: "Crown / Global Highlights (Medium / Long)", price: "" },
 { name: "Moisture or Repair Hair Spa (Medium / Long)", price: " /" },
 { name: "Hair Fall / Dandruff Treatment Spa", price: "" },
 ],
 note: "Medium vs. Long hair length confirmed upfront.",
 },
 {
 level: "LUXE",
 tagline: "Keratin, Smoothening, Hair Botox & Balayage",
 priceRange: "",
 description:
 "Long-lasting frizz control, structural smoothing, restorative Hair Botox, and custom Balayage.",
 inclusions: [
 { name: "Keratin Treatment / Smooth Shine (Medium / Long)", price: " /" },
 { name: "Smooth Straight Smoothening (Medium / Long)", price: " /" },
 { name: "Re-Bonding (Medium / Long)", price: " /" },
 { name: "Keratin Hair Spa / Custom Balayage", price: " / Consultation" },
 ],
 note: "Advance slot recommended for 2.5–4 hour smoothing rituals.",
 },
 ],
 pricingConditions: [
 "Hair length & density: Colour, highlights, keratin, smoothening, and spa treatments are priced by Medium and Long hair length as listed.",
 "Custom Balayage and Hair Botox are quoted after an in-salon texture and porosity consultation.",
 "Member Privilege: 10% to 15% off applicable on Hair Services per in-salon membership terms.",
 "Advance appointment is recommended for Balayage, Highlights, Keratin, and Re-Bonding.",
 ],
 faqs: [
 {
 question: "How much do women's haircuts, global hair colour, and highlights cost at B★STAR Salon?",
 answer:
 "Women's Basic Haircuts Layer Cut Trims and a complete Change of Hair Style. Global Hair Color (Medium) to (Long), Ammonia-Free Global Color to Crown Highlights to and Global Highlights to.",
 },
 {
 question: "What is the difference between Keratin Treatment, Hair Botox, and Smooth Straight?",
 answer:
 "Keratin Treatment and Hair Botox infuse conditioning proteins to tame frizz, add shine, and keep natural body. Smooth Straight and Re-Bonding permanently relax curls for a sleek, pin-straight look.",
 },
 {
 question: "Do I need an advance appointment for balayage or keratin in Battarahalli?",
 answer:
 "Walk-ins are welcome for haircuts and hair spas, while multi-hour services such as balayage, highlights, keratin, and smoothening are best booked ahead via our Book Appointment page or WhatsApp (+91 99029 49549).",
 },
 ],
 },
 {
 id: "skin",
 slug: "skin",
 number: "02",
 title: "Skin and Beauty Services",
 navTitle: "Skin & Beauty",
 seoTitle:
 "Skin & Beauty Salon near Anandapura & Battarahalli | HydraFacial, O3+ & Waxing | B★STAR",
 seoDescription:
 "Experience HydraFacial, O3+ Whitening & Bridal Facials, cleanups detan treatments, hygienic waxing, and precision eyebrow threading at B★STAR Unisex Salon, Bengaluru.",
 heroEyebrow: "Clinical Hydration • Radiance Facials • Essential Grooming",
 heroHeadline: "Thoughtful Skin Treatments, O3+ Glow Rituals & Gentle Beauty Care",
 shortDesc:
 "Signature facials, HydraFacial, O3+ treatments, pore cleanups, honey/flavour/Brazilian waxing, precision threading, and face & body detan.",
 longDesc:
 "Sun exposure, daily traffic dust along TC Palya Main Road, and indoor air-conditioning can leave skin congested and uneven. Our aestheticians tailor cleanups, detan packs, O3+ brightening rituals, and 7-step HydraFacials to restore calm, hydrated clarity.",
 editorialIntro:
 "Every facial, waxing, and threading session at B★STAR takes place in clean, private treatment zones using fresh disposable strips, sanitised tools, and trusted professional skincare ranges including O3+ and Lotus.",
 consultationProcess: [
 {
 step: "01",
 title: "Skin Sensitivity Assessment",
 detail:
 "We check hydration levels, sun tan, active breakouts, and sensitivity before selecting a fruit, gold, Lotus, O3+, or HydraFacial protocol.",
 },
 {
 step: "02",
 title: "Gentle Hygienic Execution",
 detail:
 "Clean towels, temperature-tested wax, single-use applicators, and light-handed extraction protect your skin barrier.",
 },
 {
 step: "03",
 title: "Soothing Post-Treatment Finish",
 detail:
 "Treatments wrap up with calming toning and practical sun-care advice suited to Bengaluru's daytime UV.",
 },
 ],
 image: "/images/salon/skin-hydrafacial.jpg",
 imageAlt: "HydraFacial and skin radiance therapy at B★STAR Unisex Salon",
 services: [
 {
 id: "hydrafacial-and-o3",
 name: "HydraFacial & O3+ Advanced Treatments",
 category: "skin",
 description:
 "High-performance brightening and hydration rituals: O3+ Clean Up, Lotus Insta Fair, Lotus Gold Sheen Facial, O3+ Whitening Facial, 4-Layer Facial, O3+ Bridal Facial, and Clinical HydraFacial.",
 priceInfo: "",
 duration: "60–90 mins",
 highlights: [
 "Deep vortex pore cleansing & serum hydration with HydraFacial",
 "Genuine O3+ Whitening and Bridal glow formulations",
 "Lotus Gold Sheen & 4-Layer occasion facials",
 ],
 image: "/images/salon/skin-hydrafacial.jpg",
 imageAlt: "Advanced HydraFacial skin treatment at B★STAR Salon Battarahalli",
 },
 {
 id: "signature-facials-cleanups",
 name: "Facials & Deep Pore Cleanups",
 category: "skin",
 description:
 "Cleanups: Classic, Fruit, Chocolate, Red Wine, Lotus Whitening, Detan Clean Up. Facials: Eye Rejuvenation, Classic, Fruit, Chocolate, Red Wine, Detan, Gold, Skin Whitening, Anti-Aging, and Anti-Pigmentation.",
 priceInfo: "Cleanups • Facials",
 duration: "35–75 mins",
 highlights: [
 "Gentle blackhead & whitehead pore extraction",
 "Relaxing facial massage to boost circulation",
 "Options for quick 40-minute cleanups or full 70-minute facials",
 ],
 image: "/images/salon/skin-gold-facial.jpg",
 imageAlt: "Relaxing gold facial and cleanup ritual at B★STAR Unisex Salon",
 },
 {
 id: "detan-and-brightening",
 name: "Detan, Oxy Bleach & O3+ Body Brightening",
 category: "skin",
 description:
 "Targeted sun-tan removal for face, arms, legs, neck, and full body: Face Detan, Face & Neck Detan, Full Arms Detan, Full Legs Detan, Full Body Detan, Oxy Bleach, and O3+ Detan.",
 priceInfo: "",
 duration: "20–75 mins",
 highlights: [
 "Clears stubborn commute tan on face, neck & arms",
 "Standard Detan, Oxy Bleach & premium O3+ Detan tiers",
 "Even-toned radiance with cooling post-pack finish",
 ],
 image: "/images/salon/skin-detan-facial.jpg",
 imageAlt: "Face and body detan brightening treatment at B★STAR Salon",
 },
 {
 id: "waxing-and-threading",
 name: "Waxing (Honey, Flavour & Brazilian) & Threading",
 category: "skin",
 description:
 "Precision Threading: Forehead, Upper Lip, Eyebrows, Chin, Full Face. Hygienic Waxing: Honey Waxing, Flavour Waxing, and Brazilian Waxing.",
 priceInfo: "Threading • Waxing",
 duration: "10–90 mins",
 highlights: [
 "Crisp, balanced eyebrow shaping",
 "Choice of Honey, Flavour, and gentle Brazilian wax",
 "Private, hygienic cabin comfort",
 ],
 image: "/images/salon/beauty-threading.jpg",
 imageAlt: "Hygienic salon waxing and eyebrow threading service at B★STAR Unisex Salon",
 },
 ],
 pricingTiers: [
 {
 level: "ESSENTIAL",
 tagline: "Cleanups, Threading & Honey Waxing",
 priceRange: "",
 description:
 "Quick pore cleanups, fruit facials, daily sun-tan removal, threading, and honey waxing.",
 inclusions: [
 { name: "Eyebrow Threading / Upper Lip", price: " /" },
 { name: "Classic / Fruit Clean Up", price: " /" },
 { name: "Face Detan / Classic Facial", price: " /" },
 { name: "Honey Waxing (Full Arms / Full Legs)", price: " /" },
 ],
 note: "Walk-ins welcome daily 9:00 AM – 9:00 PM.",
 },
 {
 level: "PREMIUM",
 tagline: "Gold, Lotus, O3+ & Flavour Waxing",
 priceRange: "",
 description:
 "Targeted brightening facials, Lotus & O3+ formulations, full-body detan, and flavour waxing.",
 inclusions: [
 { name: "O3+ Clean Up / Lotus Insta Fair", price: " /" },
 { name: "Gold Facial / Lotus Gold Sheen", price: " /" },
 { name: "O3+ Whitening Facial / Anti-Pigmentation", price: " /" },
 { name: "Flavour Waxing (Full Arms / Full Legs)", price: " /" },
 ],
 note: "Includes soothing post-treatment toning.",
 },
 {
 level: "LUXE",
 tagline: "HydraFacial, O3+ Bridal & 4-Layer Rituals",
 priceRange: "",
 description:
 "Clinical vortex HydraFacial, 4-Layer occasion facial, and O3+ Bridal glow therapy.",
 inclusions: [
 { name: "Clinical 7-Step HydraFacial", price: "" },
 { name: "O3+ Bridal Facial", price: "" },
 { name: "4-Layer Rejuvenating Facial", price: "" },
 { name: "Full Body O3+ Detan / Brazilian Bikini Wax", price: " /" },
 ],
 note: "Ideal 2–4 days before special occasions or bridal events.",
 },
 ],
 pricingConditions: [
 "All facial, cleanup, detan, waxing, and threading prices shown are per-session salon rates.",
 "Skin sensitivity check is performed prior to HydraFacial, O3+, and Brazilian waxing.",
 "Single-use disposable waxing strips and fresh sanitised towels are included in every session.",
 "Member Privilege: 10% to 15% off applicable per in-salon membership card guidelines.",
 ],
 faqs: [
 {
 question: "What are the HydraFacial and O3+ Facial prices at B★STAR Salon?",
 answer:
 "Our HydraFacial O3+ Bridal Facial O3+ Whitening Facial and O3+ Clean Up. Classic Clean Ups start and Classic Facials start.",
 },
 {
 question: "Which waxing options do you offer?",
 answer:
 "We offer three waxing tiers: Honey Waxing, Flavour Waxing, and Brazilian Waxing for delicate zones.",
 },
 ],
 },
 {
 id: "makeup",
 slug: "makeup",
 number: "03",
 title: "Makeup",
 navTitle: "Makeup",
 seoTitle:
 "Party Makeup, Occasion Makeup & Saree Draping in Battarahalli & TC Palya | B★STAR",
 seoDescription:
 "Book Light & Occasion Makeup, Party Makeup, Saree Draping, and Event Hair Styling at B★STAR Unisex Salon, Battarahalli, Bengaluru.",
 heroEyebrow: "Occasion Glam • Party Makeup • Saree Draping",
 heroHeadline: "Skin-True Party Makeup, Occasion Styling & Saree Draping",
 shortDesc:
 "Light / Occasion Makeup, Party Makeup, Saree Draping, and event blow-dry, tong curls, or sleek ironing.",
 longDesc:
 "Whether you are attending a daytime engagement, evening reception, birthday, or festive celebration across Battarahalli, TC Palya, KR Puram, or Hoodi, our makeup artists deliver balanced, crease-free, camera-friendly finishes tailored to your undertone and outfit.",
 editorialIntro:
 "Every makeup session begins with clean skin prep and shade matching—paired effortlessly with crisp saree pleating or soft tong waves under one roof at Stylo Plaza.",
 consultationProcess: [
 {
 step: "01",
 title: "Outfit & Undertone Match",
 detail:
 "We coordinate eye tones, lip shades, and coverage level with your saree, lehenga, or evening dress and event lighting.",
 },
 {
 step: "02",
 title: "Skin Prep & Long-Wear Base",
 detail:
 "Hydrating prep and seamless foundation blending designed to stay comfortable through Bengaluru celebrations.",
 },
 {
 step: "03",
 title: "Hair Styling & Saree Draping Add-On",
 detail:
 "Pair your look with Wash & Blow Dry, Tongs/Hot Rollers, or Saree Draping.",
 },
 ],
 image: "/images/salon/party-makeup.jpg",
 imageAlt: "Party makeup and occasion styling at B★STAR Unisex Salon Bengaluru",
 services: [
 {
 id: "occasion-light-makeup",
 name: "Light & Occasion Makeup",
 category: "makeup",
 description:
 "Soft, breathable daytime and subtle celebration makeup: even-toned complexion, natural eye definition, and soft lip colour ideal for poojas, office events, and family gatherings.",
 priceInfo: "",
 duration: "45–60 mins",
 highlights: [
 "Lightweight, natural skin-true finish",
 "Ideal for daytime ceremonies & portraits",
 "Pairs smoothly with blow-dry or saree draping",
 ],
 image: "/images/salon/party-makeup.jpg",
 imageAlt: "Light and occasion makeup at B★STAR Unisex Salon",
 },
 {
 id: "party-makeup",
 name: "Party Makeup",
 category: "makeup",
 description:
 "Full evening and reception glamour: defined smokey or shimmer eyes, balanced contour, long-wear base, and coordinated lip finish for bridesmaids, guests, and evening events.",
 priceInfo: "",
 duration: "60–90 mins",
 highlights: [
 "Long-wear evening & flash-photography finish",
 "Customised eye & lip palette for your outfit",
 "Group bookings welcome for wedding families",
 ],
 image: "/images/salon/party-makeup.jpg",
 imageAlt: "Evening party makeup at B★STAR Salon Battarahalli",
 },
 {
 id: "saree-draping-styling",
 name: "Saree Draping & Event Hair Styling",
 category: "makeup",
 description:
 "Crisp silk, Kanjeevaram, organza, and designer Saree Draping, alongside Wash & Blow Dry, Tongs / Hot Rollers, and Crimping / Ironing.",
 priceInfo: "Draping • Styling",
 duration: "30–60 mins",
 highlights: [
 "Neat box pleats & secure shoulder/waist pinning",
 "Soft tong waves, bouncy blow-dry & sleek ironing",
 "Convenient single-stop prep before your event",
 ],
 image: "/images/salon/hair-heat-styling.jpg",
 imageAlt: "Event hair styling and saree draping at B★STAR Salon",
 },
 ],
 pricingTiers: [
 {
 level: "ESSENTIAL",
 tagline: "Daytime Makeup & Saree Draping",
 priceRange: "",
 description:
 "Clean, understated daytime makeup and crisp saree draping for family or office occasions.",
 inclusions: [
 { name: "Light / Occasion Makeup", price: "" },
 { name: "Saree Draping", price: "Starts" },
 { name: "Wash & Blow Dry (Medium / Long)", price: " /" },
 ],
 note: "Quick 45–60 minute appointments.",
 },
 {
 level: "PREMIUM",
 tagline: "Evening Party Makeup & Hair Styling",
 priceRange: "",
 description:
 "Fuller evening party glamour paired with tong curls or sleek thermal styling.",
 inclusions: [
 { name: "Party Makeup", price: "" },
 { name: "Tongs / Hot Rollers (Medium / Long)", price: " /" },
 { name: "Crimping / Ironing (Medium / Long)", price: " /" },
 ],
 note: "Advance booking recommended on weekends & wedding dates.",
 },
 {
 level: "LUXE",
 tagline: "Full Bridal Upgrade",
 priceRange: "",
 description:
 "For brides seeking complete wedding-day Bridal Make Up, Hair Styling & Saree Draping or Pre-Bridal care.",
 inclusions: [
 { name: "Bridal Make Up + Hair Styling + Saree Draping", price: "" },
 { name: "Bridal Premium Pre-Bridal (7 Services)", price: "" },
 ],
 note: "See our dedicated Bridal & Packages page (/services/bridal).",
 },
 ],
 pricingConditions: [
 "Light / Occasion Makeup and Party Makeup are fixed salon-studio service rates.",
 "Saree Draping depending on pleat complexity and fabric.",
 "Advance appointment is recommended for weekend evening slots and group family bookings.",
 ],
 faqs: [
 {
 question: "What is the difference between Light Makeup and Party Makeup?",
 answer:
 "Light / Occasion Makeup gives a soft, breathable daytime look, while Party Makeup provides fuller evening coverage, deeper eye definition, and long-wear reception finish.",
 },
 {
 question: "Can I book hair styling and saree draping together with makeup?",
 answer:
 "Yes. You can pair your makeup with Saree Draping and Wash & Blow Dry or Tongs/Curls in a single visit.",
 },
 ],
 },
 {
 id: "grooming",
 slug: "grooming",
 number: "03",
 title: "Men's Grooming",
 navTitle: "Men's Grooming",
 seoTitle:
 "Men's Grooming & Haircut in Battarahalli, TC Palya | Haircut & Beard Styling | B★STAR",
 seoDescription:
 "Sharp men's haircuts, beard designing, ammonia-free hair colouring, cooling head massage, hair spa, and men's detan facials at B★STAR Unisex Salon, Battarahalli, Bengaluru.",
 heroEyebrow: "Scissor & Clipper Precision • Beard Craft • Scalp Recovery",
 heroHeadline: "Refined Men's Haircuts, Beard Styling & Relaxing Head Massage",
 shortDesc:
 "Men's haircuts, restyling, beard styling, traditional shave, grey-coverage hair colouring, head massage, hair spa, and men's skin care.",
 longDesc:
 "Designed for professionals, students, and residents across Battarahalli, Anandapura, and KR Puram who appreciate clean fades, well-proportioned scissor work, sanitized grooming tools, and honest everyday pricing.",
 editorialIntro:
 "From a crisp 30-minute weekday haircut before work to a weekend head massage, beard sculpt, and detan cleanup, our stylists listen closely to your preferred length and neckline finish.",
 consultationProcess: [
 {
 step: "01",
 title: "Silhouette & Crown Check",
 detail:
 "We align fade height, side taper, and crown volume with your head shape and daily styling routine.",
 },
 {
 step: "02",
 title: "Sanitized Clipper & Razor Detailing",
 detail:
 "Clean blades, neat beard cheek/neckline symmetry, and refreshing post-cut wash options.",
 },
 {
 step: "03",
 title: "Optional Scalp or Detan Refresh",
 detail:
 "Pair your haircut with a wash & conditioning, head massage, or cleanup.",
 },
 ],
 image: "/images/salon/service-mens-grooming.jpg",
 imageAlt: "Men's precision haircut and beard grooming at B★STAR Unisex Salon",
 services: [
 {
 id: "mens-haircuts-beard",
 name: "Men's Haircuts & Beard Styling",
 category: "grooming",
 description:
 "Everyday precision grooming: Men's Hair Cut, Change of Hair Style / Restyle, Beard Designing, Clean Traditional Shave, and Hair Wash & Conditioning.",
 priceInfo: "",
 duration: "20–45 mins",
 highlights: [
 "Classic scissor cuts, modern tapers & skin fades",
 "Sharp beard shaping & clean razor line-ups",
 "Quick weekday appointments from 9:00 AM",
 ],
 image: "/images/salon/grooming-beard-styling.jpg",
 imageAlt: "Barber scissor and clipper haircut and beard styling at B★STAR Salon Battarahalli",
 },
 {
 id: "mens-hair-colouring",
 name: "Men's Hair Colouring & Highlights",
 category: "grooming",
 description:
 "Natural-looking tone and grey blending: Global Color, Ammonia-Free Hair Coloring, Fashion Color, Crown/Cap Highlights, and Individual Streaks.",
 priceInfo: "/streak •",
 duration: "40–60 mins",
 highlights: [
 "Subtle natural black/brown grey coverage",
 "Scalp-friendly ammonia-free colour option",
 "Textured streaks & contemporary highlights",
 ],
 image: "/images/salon/service-mens-grooming.jpg",
 imageAlt: "Men's hair colouring and styling at B★STAR Unisex Salon",
 },
 {
 id: "mens-head-massage-spa",
 name: "Head Massage & Men's Scalp Treatments",
 category: "grooming",
 description:
 "Deep stress relief and scalp care: Relaxing Head Massage, Dandruff Scalp Treatment, Classic Hair Spa, Hair Fall Treatment, Dandruff Treatment Spa, and Keratin Hair Spa.",
 priceInfo: "",
 duration: "30–60 mins",
 highlights: [
 "One of B★STAR's most-reviewed services on Google",
 "Targets dandruff flakes, dryness & work stress",
 "Thorough hair wash and conditioning finish",
 ],
 image: "/images/salon/mens-head-massage.jpg",
 imageAlt: "Relaxing head massage and scalp spa at B★STAR Salon",
 },
 {
 id: "mens-skin-grooming",
 name: "Men's Cleanups, Detan & Facials",
 category: "grooming",
 description:
 "Tailored skin clarity for men: Classic Clean Up, Fruit Clean Up, Chocolate Clean Up, Red Wine Clean Up, Lotus Whitening Clean Up, Detan Clean Up, O3+ Clean Up, Classic Facial, Detan Facial, Gold Facial, O3+ Whitening, and HydraFacial.",
 priceInfo: "",
 duration: "35–75 mins",
 highlights: [
 "Removes outdoor sun tan, oil buildup & blackheads",
 "Groom-ready O3+ Bridal/Groom Facial & HydraFacial options",
 "Refreshing, non-greasy finish",
 ],
 image: "/images/salon/mens-skin-grooming.jpg",
 imageAlt: "Men's detan cleanup and facial care at B★STAR Unisex Salon",
 },
 ],
 pricingTiers: [
 {
 level: "ESSENTIAL",
 tagline: "Everyday Haircut, Beard & Shave",
 priceRange: "",
 description:
 "Clean haircuts, beard designing, traditional shave, hair wash, and relaxing head massage.",
 inclusions: [
 { name: "Men's Hair Cut / Restyle", price: " /" },
 { name: "Beard Designing / Clean Shave", price: " /" },
 { name: "Hair Wash & Conditioning", price: "" },
 { name: "Relaxing Head Massage", price: "" },
 ],
 note: "Walk-in friendly every day from 9:00 AM – 9:00 PM.",
 },
 {
 level: "PREMIUM",
 tagline: "Ammonia-Free Colour, Scalp Spa & Cleanups",
 priceRange: "",
 description:
 "Grey-blending colour, anti-dandruff or hair-fall scalp care, and men's detan cleanups.",
 inclusions: [
 { name: "Global Color / Ammonia-Free Color", price: " /" },
 { name: "Men's Highlights / Fashion Color", price: " /" },
 { name: "Keratin or Dandruff Treatment Spa", price: "" },
 { name: "Detan / O3+ Clean Up", price: " /" },
 ],
 note: "10% to 20% Member Privilege applicable per salon terms.",
 },
 {
 level: "LUXE",
 tagline: "Advanced Facials, O3+ & HydraFacial",
 priceRange: "",
 description:
 "Groom-ready brightening facials, Gold & O3+ Whitening rituals, and clinical HydraFacial.",
 inclusions: [
 { name: "Detan Facial / Gold Facial", price: " /" },
 { name: "O3+ Whitening Facial", price: "" },
 { name: "Clinical 7-Step HydraFacial", price: "" },
 ],
 note: "Popular for grooms, engagements & milestone events.",
 },
 ],
 pricingConditions: [
 "Men's Haircut, Beard Designing, and Head Massage are fixed in-salon rates.",
 "Member Privilege: 10% to 20% off on Men's Grooming services per in-salon membership rules.",
 ],
 faqs: [
 {
 question: "How much is a men's haircut, beard trim, and head massage at B★STAR?",
 answer:
 "A Men's Hair Cut Beard Designing a Traditional Shave and a Relaxing Head Massage.",
 },
 {
 question: "Do you offer ammonia-free hair colour for men?",
 answer:
 "Yes. Men's Ammonia-Free Hair Coloring standard Global Hair Color Fashion Color and Highlights.",
 },
 ],
 },
 {
 id: "nails",
 slug: "nails",
 number: "04",
 title: "Nails and Spa",
 navTitle: "Nails & Spa",
 seoTitle:
 "Manicure, Crystal Spa Pedicure & Nail Extensions in Battarahalli | B★STAR Salon",
 seoDescription:
 "Relax with Classic, Spa, Chocolate, Paraffin, and Crystal Spa Manicures & Pedicures, foot reflexology massage, and gel nail extensions at B★STAR Unisex Salon, TC Palya Main Road.",
 heroEyebrow: "Hand & Foot Care • Paraffin Therapy • Nail Artistry",
 heroHeadline: "Restorative Manicures, Spa Pedicures & Polished Nail Care",
 shortDesc:
 "Classic, Spa, Chocolate, Paraffin, and Crystal Spa manicures & pedicures, hand and foot massages, polish care, and gel nail extensions.",
 longDesc:
 "Give tired hands and feet unhurried care. Our dedicated pedicure and manicure stations combine warm mineral soaks, cuticle detailing, heel exfoliation, nourishing paraffin or crystal gel therapies, and neat colour finishes.",
 editorialIntro:
 "Customers frequently pair our Spa Pedicure + Manicure Combos with hair spa or facial visits for a complete head-to-toe reset.",
 consultationProcess: [
 {
 step: "01",
 title: "Warm Hygienic Soak & Prep",
 detail:
 "Sanitised basins, nail shaping, gentle cuticle care, and targeted heel smoothing.",
 },
 {
 step: "02",
 title: "Choice of Spa Ritual",
 detail:
 "Choose Classic, Botanical Spa, Chocolate, Warm Paraffin Wax, or Crystal Spa exfoliation.",
 },
 {
 step: "03",
 title: "Massage & Polish / Extension Finish",
 detail:
 "Calming hand or foot massage followed by clean buffing, nail colour, or custom gel extensions.",
 },
 ],
 image: "/images/salon/nails-crystal-paraffin.jpg",
 imageAlt: "Luxury manicure and spa pedicure basin at B★STAR Unisex Salon",
 services: [
 {
 id: "manicure-services",
 name: "Classic, Spa, Chocolate & Crystal Manicures",
 category: "nails",
 description:
 "Complete hand, nail, and cuticle grooming: Nail Polish, Cut & File, Classic Manicure, Spa Manicure, Chocolate Manicure, Paraffin Manicure, and Crystal Spa Manicure.",
 priceInfo: "",
 duration: "20–45 mins",
 highlights: [
 "Neat nail shaping, cuticle softening & tan-clearing scrub",
 "Warm Paraffin wax option for dry hands",
 "Clean polish application included",
 ],
 image: "/images/salon/nails-classic-manicure.jpg",
 imageAlt: "Manicure and hand care ritual at B★STAR Salon",
 },
 {
 id: "pedicure-and-combos",
 name: "Pedicures & Value Mani-Pedi Combos",
 category: "nails",
 description:
 "Soothing foot care & value pairings: Classic Pedicure, Spa Pedicure, Chocolate Pedicure, Paraffin Pedicure, and Crystal Spa Pedicure.",
 priceInfo: "",
 duration: "45–90 mins",
 highlights: [
 "Effective cracked-heel buffing & dead skin removal",
 "Combo packages save to automatically",
 "Highly recommended by regular TC Palya clients",
 ],
 image: "/images/salon/nails-pedicure-spa.jpg",
 imageAlt: "Crystal and chocolate spa pedicure at B★STAR Unisex Salon",
 },
 {
 id: "hand-foot-spa-massage",
 name: "Hand Massage, Foot Reflexology & Spa Care",
 category: "nails",
 description:
 "Focused tension relief for tired limbs: Therapeutic Hand Massage and Relaxing Foot Massage, ideal after long commutes or alongside hair colour processing.",
 priceInfo: "",
 duration: "30 mins",
 highlights: [
 "Relieves foot fatigue and ankle stiffness",
 "Nourishing cream & pressure-point technique",
 "Can be booked standalone or added to any hair/skin visit",
 ],
 image: "/images/salon/nails-massage.jpg",
 imageAlt: "Therapeutic foot and hand spa massage at B★STAR Salon",
 },
 {
 id: "nail-extensions",
 name: "Nail Extensions & Custom Nail Art",
 category: "nails",
 description:
 "Gel and acrylic nail extensions, natural overlays, French tips, and occasion nail art tailored for engagements, weddings, and celebrations (booked by consultation).",
 priceInfo: "Starts",
 duration: "60–90 mins",
 highlights: [
 "Natural almond, coffin, square & oval shaping",
 "Bridal, French tip & festive nail finishes",
 "Advance slot booking recommended",
 ],
 image: "/images/salon/nail-extensions.jpg",
 imageAlt: "Custom nail extensions and polish care at B★STAR Unisex Salon",
 },
 ],
 pricingTiers: [
 {
 level: "ESSENTIAL",
 tagline: "Classic Manicure, Pedicure & Polish",
 priceRange: "",
 description:
 "Neat nail shaping, cuticle care, classic manicure & pedicure, and value Classic Combo.",
 inclusions: [
 { name: "Nail Polish / Cut & File", price: " /" },
 { name: "Classic Manicure / Classic Pedicure", price: " /" },
 { name: "Classic Pedi + Mani Combo", price: "" },
 { name: "Hand Massage / Foot Massage", price: " /" },
 ],
 note: "Saves with the Classic Mani-Pedi Combo.",
 },
 {
 level: "PREMIUM",
 tagline: "Spa, Chocolate & Paraffin Rituals",
 priceRange: "",
 description:
 "Botanical Spa, nourishing Chocolate, and warm Paraffin wax manicures, pedicures & combos.",
 inclusions: [
 { name: "Spa Manicure / Spa Pedicure", price: " /" },
 { name: "Spa Pedi + Mani Combo", price: "" },
 { name: "Chocolate or Paraffin Manicure / Pedicure", price: " /" },
 { name: "Chocolate or Paraffin Pedi + Mani Combo", price: "" },
 ],
 note: "Warm Paraffin therapy ideal for dry hands & heels.",
 },
 {
 level: "LUXE",
 tagline: "Crystal Spa & Gel Nail Extensions",
 priceRange: "+",
 description:
 "Deep-exfoliating Crystal Spa hand & foot care and custom gel nail extensions.",
 inclusions: [
 { name: "Crystal Spa Manicure / Crystal Spa Pedicure", price: " /" },
 { name: "Crystal Spa Pedi + Mani Combo", price: "" },
 { name: "Gel Nail Extensions & Custom Nail Art", price: "Starts" },
 ],
 note: "Advance appointment recommended for gel nail extensions.",
 },
 ],
 pricingConditions: [
 "All Classic, Spa, Chocolate, Paraffin, and Crystal Spa single & combo prices are fixed ratecard tariffs.",
 "Gel Nail Extensions start; final quote depends on length and custom nail art.",
 "Member Privilege: 10% to 15% off applicable per in-salon membership card guidelines.",
 ],
 faqs: [
 {
 question: "What are the manicure and pedicure combo prices at B★STAR?",
 answer:
 "Our Classic Pedi + Mani Combo Spa Pedi + Mani Combo Chocolate and Paraffin Pedi + Mani Combos, and the Crystal Spa Pedi + Mani Combo.",
 },
 {
 question: "Can I book just a foot massage or nail cut and file?",
 answer:
 "Yes. Cut & File Nail Polish Hand Massage and Foot Massage.",
 },
 ],
 },
 {
 id: "bridal",
 slug: "bridal",
 number: "05",
 title: "Bridal and Makeup",
 navTitle: "Bridal & Makeup",
 seoTitle:
 "Bridal Makeup, Pre-Bridal Package & Saree Draping in Battarahalli | B★STAR Salon",
 seoDescription:
 "Book B★STAR Unisex Salon's all-inclusive Pre-Bridal Package, Bridal Makeup with Hair Styling & Saree Draping, Party Makeup, and Occasion Makeup in Battarahalli, Bengaluru.",
 heroEyebrow: "Bridal Artistry • Pre-Bridal Rituals • Occasion Glam",
 heroHeadline: "Timeless Bridal Makeup, Pre-Bridal Care & Saree Draping",
 shortDesc:
 "Bridal makeup with hair styling & saree draping, 7-service pre-bridal package, party makeup, and light occasion makeup.",
 longDesc:
 "From peaceful pre-wedding skin and body preparation to Muhurtham, church, nikah, engagement, and reception styling, our bridal team crafts polished, skin-true makeup and secure saree draping that photographs beautifully and stays comfortable for hours.",
 editorialIntro:
 "With clearly published package pricing— for our 7-service Bridal Premium Pre-Bridal Package and for complete Bridal Make Up, Hair Styling & Saree Draping—brides and families across Battarahalli, TC Palya, Anandapura, and KR Puram can plan wedding beauty with confidence.",
 consultationProcess: [
 {
 step: "01",
 title: "Outfit, Jewellery & Undertone Consultation",
 detail:
 "Share photos of your silk saree, lehenga, or gown so we coordinate eye tones, lip shades, floral buns, and draping pleats.",
 },
 {
 step: "02",
 title: "Scheduled Pre-Bridal Timeline",
 detail:
 "Complete waxing, detan, brightening facial, hair spa, and spa mani-pedi 2 to 4 days prior to your ceremony.",
 },
 {
 step: "03",
 title: "Calm Wedding-Day Execution",
 detail:
 "Long-wear skin preparation, traditional or contemporary hair styling, ornament pinning, and crisp saree draping.",
 },
 ],
 image: "/images/salon/service-bridal-makeup.jpg",
 imageAlt: "Bridal makeup and traditional styling at B★STAR Unisex Salon Bengaluru",
 services: [
 {
 id: "bridal-makeup-package",
 name: "Bridal Make Up, Hair Styling & Saree Draping Package",
 category: "bridal",
 description:
 "Complete wedding-day bridal artistry package: High-definition Bridal Make Up tailored to your skin undertone, traditional braid/bun or contemporary bridal hair styling, and neat Saree Draping with pleat and pallu pinning.",
 priceInfo: " Package",
 duration: "180–240 mins",
 highlights: [
 "Includes Bridal Make Up + Hair Styling + Saree Draping",
 "Long-lasting, camera-friendly complexion finish",
 "Jewellery & fresh flower hair accessory pinning",
 ],
 image: "/images/salon/service-bridal-makeup.jpg",
 imageAlt: "Complete bridal makeup and saree draping at B★STAR Salon",
 },
 {
 id: "pre-bridal-services",
 name: "Bridal Premium Pre-Bridal Package (7 Services)",
 category: "bridal",
 description:
 "All-inclusive head-to-toe pre-bridal preparation: Skin Brightening Facial, Waxing, Restorative Hair Spa, Body Brightening, Spa Manicure, Spa Pedicure, and Hair Wash & Blow Dry.",
 priceInfo: " Package",
 duration: "210–270 mins",
 highlights: [
 "7 essential pre-wedding services bundled transparently",
 "Ideal 2–5 days before engagement or wedding day",
 "Can be split across two relaxed appointments if preferred",
 ],
 image: "/images/salon/service-bridal-makeup.jpg",
 imageAlt: "Pre-bridal skin and hair preparation at B★STAR Unisex Salon",
 },
 {
 id: "party-and-occasion-makeup",
 name: "Party Makeup & Light Occasion Makeup",
 category: "bridal",
 description:
 "Polished event styling for bridesmaids, family members, receptions, birthdays, and festive gatherings: Party Makeup for fuller evening glamour, and Light Makeup for soft daytime or office celebrations.",
 priceInfo: "",
 duration: "45–90 mins",
 highlights: [
 "Light Occasion Makeup • Full Party Makeup",
 "Balanced skin finish without heavy caking",
 "Group bookings available for wedding families",
 ],
 image: "/images/salon/party-makeup.jpg",
 imageAlt: "Party and occasion makeup artistry at B★STAR Salon",
 },
 {
 id: "saree-draping",
 name: "Professional Saree Draping & Event Hair Styling",
 category: "bridal",
 description:
 "Standalone silk, Kanjeevaram, organza, and designer saree pleating and pinning, alongside Wash & Blow Dry, Tongs/Curls, and festive updos.",
 priceInfo: "Saree Draping",
 duration: "30–60 mins",
 highlights: [
 "Crisp box pleats & secure shoulder/waist pinning",
 "Pairs seamlessly with Light or Party Makeup",
 "Home/venue bridal enquiries available on advance request",
 ],
 image: "/images/salon/service-bridal-makeup.jpg",
 imageAlt: "Traditional saree draping and bridal styling at B★STAR Unisex Salon",
 },
 ],
 pricingTiers: [
 {
 level: "ESSENTIAL",
 tagline: "Occasion & Family Member Styling",
 priceRange: "",
 description:
 "For bridesmaids, mothers, and wedding guests booking standalone makeup or saree draping.",
 inclusions: [
 { name: "Saree Draping", price: "Starts" },
 { name: "Light / Occasion Makeup", price: "" },
 { name: "Party Makeup", price: "" },
 ],
 note: "Published B★STAR occasion rates; group bookings welcome.",
 },
 {
 level: "PREMIUM",
 tagline: "Bridal Premium Pre-Bridal Package",
 priceRange: " Package",
 description:
 "All-inclusive 7-service pre-wedding head-to-toe preparation 2–5 days before the ceremony.",
 inclusions: [
 { name: "Skin Brightening Facial + Body Brightening", price: "Included" },
 { name: "Waxing + Hair Spa + Hair Wash & Blow Dry", price: "Included" },
 { name: "Spa Manicure + Spa Pedicure", price: "Included" },
 { name: "Complete 7-Service Pre-Bridal Bundle", price: "" },
 ],
 note: "Can be scheduled across 1 or 2 relaxed salon visits.",
 },
 {
 level: "LUXE",
 tagline: "Complete Wedding-Day Bridal Package",
 priceRange: " Package",
 description:
 "Full wedding-day Bridal Make Up, traditional or contemporary Hair Styling, and crisp Saree Draping.",
 inclusions: [
 { name: "High-Definition Bridal Make Up", price: "Included" },
 { name: "Bridal Hair Styling & Floral/Jewellery Pinning", price: "Included" },
 { name: "Traditional / Designer Saree Draping", price: "Included" },
 { name: "Complete Bridal Package", price: "" },
 ],
 note: "Advance date reservation required.",
 },
 ],
 pricingConditions: [
 "Bridal Premium Pre-Bridal Package and Bridal Make Up Package are published package rates.",
 "Saree Draping depending on drape style and fabric.",
 "Advance appointment and outfit/jewellery consultation are required for wedding-day bridal slots.",
 ],
 faqs: [
 {
 question: "What is included in the and Bridal Packages at B★STAR?",
 answer:
 "The Bridal Premium Package is a 7-service pre-bridal bundle covering Skin Brightening, Waxing, Hair Spa, Body Brightening, Spa Manicure, Spa Pedicure, and Hair Wash & Blow Dry. The Bridal Make Up Package covers wedding-day Bridal Makeup, Hair Styling, and Saree Draping.",
 },
 {
 question: "How much is party makeup or light occasion makeup?",
 answer:
 "Party Makeup and Light Makeup for daytime or subtle celebrations. Standalone saree draping.",
 },
 ],
 },
  ] as ServiceCategory[],
  priceMenuSections: [
    {
      id: "hair-cuts-styling",
      categorySlug: "hair",
      categoryLabel: "Hair Services",
      groupTitle: "Women's & Kids Haircuts & Styling",
      priceColumnLabel: "Price",
      secondaryColumnLabel: "Long Hair",
      memberPrivilege: "Member Price: 10% to 15% off",
      rows: [
        { name: "Fringe Cut", price: "₹200" },
        { name: "Kids Hair Cut", price: "₹250" },
        { name: "Hair Wash & Plain Dry", price: "₹400" },
        { name: "Basic Hair Cuts", price: "₹550" },
        { name: "Layer Cut Trim", price: "₹600" },
        { name: "Change of Hair Style", price: "₹800" },
        { name: "Wash & Blow Dry (Medium / Long)", price: "₹650", secondaryPrice: "₹600" },
        { name: "Tongs / Hot Rollers (Medium / Long)", price: "₹750", secondaryPrice: "₹700" },
        { name: "Crimping / Ironing (Medium / Long)", price: "₹700", secondaryPrice: "₹800" },
      ],
    },
    {
      id: "hair-colouring-highlights",
      categorySlug: "hair",
      categoryLabel: "Hair Services",
      groupTitle: "Women's Hair Colouring, Highlights & Balayage",
      priceColumnLabel: "Medium",
      secondaryColumnLabel: "Long",
      memberPrivilege: "Member Price: 10% to 15% off",
      rows: [
        { name: "Root Touch Up", price: "₹1,000", secondaryPrice: "₹1,100" },
        { name: "Root Touch Up (Ammonia-Free)", price: "₹1,200", secondaryPrice: "₹1,300" },
        { name: "Global Color", price: "₹2,600", secondaryPrice: "₹3,000" },
        { name: "Global Color (Ammonia-Free)", price: "₹3,000", secondaryPrice: "₹3,500" },
        { name: "Fashion Color", price: "₹2,800", secondaryPrice: "₹3,300" },
        { name: "Crown Highlights", price: "₹1,600", secondaryPrice: "₹1,800" },
        { name: "Global Highlights", price: "₹3,300", secondaryPrice: "₹3,800" },
        { name: "Individual Highlight Streak", price: "₹350", note: "Per streak" },
        { name: "Custom Balayage / Foilayage", price: "Consultation", note: "Quoted by length & tone" },
      ],
    },
    {
      id: "hair-advance-spa",
      categorySlug: "hair",
      categoryLabel: "Hair Services",
      groupTitle: "Keratin, Hair Smoothening, Hair Botox & Scalp Spa",
      priceColumnLabel: "Medium",
      secondaryColumnLabel: "Long",
      memberPrivilege: "Member Price: 10% to 15% off",
      rows: [
        { name: "Keratin Treatment", price: "₹5,000", secondaryPrice: "₹6,000" },
        { name: "Smooth Shine", price: "₹5,000", secondaryPrice: "₹6,000" },
        { name: "Smooth Straight (Hair Smoothening)", price: "₹6,000", secondaryPrice: "₹7,000" },
        { name: "Re-Bonding", price: "₹7,000", secondaryPrice: "₹8,000" },
        { name: "Smoothing / Rebonding Root Touch Up", price: "₹3,000", secondaryPrice: "₹4,000" },
        { name: "Hair Botox Restorative Treatment", price: "₹5,000+", note: "Assessed by density" },
        { name: "Head Massage (Women)", price: "₹500" },
        { name: "Classic Hair Spa", price: "₹750", secondaryPrice: "₹850" },
        { name: "Deep Conditioning", price: "₹750", secondaryPrice: "₹850" },
        { name: "Dandruff Scalp Treatment", price: "₹800" },
        { name: "Repair Treatment", price: "₹1,000", secondaryPrice: "₹1,100" },
        { name: "Moisture Hair Spa", price: "₹1,000", secondaryPrice: "₹1,100" },
        { name: "Hair Fall Treatment", price: "₹1,000", secondaryPrice: "₹1,200" },
        { name: "Dandruff Treatment", price: "₹1,000", secondaryPrice: "₹1,200" },
        { name: "Keratin Spa", price: "₹1,500", secondaryPrice: "₹1,800" },
      ],
    },
    {
      id: "skin-cleanups-facials",
      categorySlug: "skin",
      categoryLabel: "Skin & Beauty",
      groupTitle: "Clean Ups, Signature Facials, O3+ & HydraFacial",
      priceColumnLabel: "Price",
      memberPrivilege: "Member Price: 10% to 15% off",
      rows: [
        { name: "Classic Clean Up", price: "₹450" },
        { name: "Fruit Clean Up", price: "₹550" },
        { name: "Chocolate Clean Up", price: "₹600" },
        { name: "Red Wine Clean Up", price: "₹700" },
        { name: "Lotus Whitening Clean Up", price: "₹800" },
        { name: "Detan Clean Up", price: "₹900" },
        { name: "O3+ Clean Up", price: "₹1,000" },
        { name: "Eye Rejuvenation", price: "₹700" },
        { name: "Classic Facial", price: "₹850" },
        { name: "Fruit Facial", price: "₹950" },
        { name: "Chocolate Facial", price: "₹1,200" },
        { name: "Red Wine Facial", price: "₹1,200" },
        { name: "Detan Facial", price: "₹1,400" },
        { name: "Lotus Insta Fair Facial", price: "₹1,750" },
        { name: "Gold Facial", price: "₹1,800" },
        { name: "Lotus Gold Sheen Facial", price: "₹2,300" },
        { name: "Skin Whitening Facial", price: "₹2,500" },
        { name: "Anti-Aging Facial", price: "₹2,500" },
        { name: "Anti-Pigmentation Facial", price: "₹2,800" },
        { name: "O3+ Whitening Facial", price: "₹3,000" },
        { name: "4-Layer Facial", price: "₹3,800" },
        { name: "O3+ Bridal Facial", price: "₹4,000" },
        { name: "HydraFacial", price: "₹4,000" },
      ],
    },
    {
      id: "skin-detan-waxing-threading",
      categorySlug: "skin",
      categoryLabel: "Skin & Beauty",
      groupTitle: "Detan, Oxy Bleach, O3+ Detan, Waxing & Threading",
      priceColumnLabel: "Standard",
      secondaryColumnLabel: "Premium / O3+",
      memberPrivilege: "Member Price: 10% to 15% off",
      rows: [
        { name: "Eyebrow Threading", price: "₹50" },
        { name: "Upper Lip / Forehead / Chin Threading", price: "₹30 – ₹50" },
        { name: "Full Face Threading", price: "₹250" },
        { name: "Face Detan (Standard / O3+ Detan)", price: "₹400", secondaryPrice: "₹500" },
        { name: "Face & Neck Detan (Standard / O3+ Detan)", price: "₹500", secondaryPrice: "₹800" },
        { name: "Under Arms Detan (Standard / O3+ Detan)", price: "₹200", secondaryPrice: "₹300" },
        { name: "Full Arms Detan (Standard / O3+ Detan)", price: "₹600", secondaryPrice: "₹800" },
        { name: "Half Legs Detan (Standard / O3+ Detan)", price: "₹500", secondaryPrice: "₹800" },
        { name: "Full Legs Detan (Standard / O3+ Detan)", price: "₹800", secondaryPrice: "₹1,100" },
        { name: "Full Body Detan (Standard / O3+ Detan)", price: "₹2,500", secondaryPrice: "₹3,000" },
        { name: "Face / Full Body Oxy Bleach", price: "₹300", secondaryPrice: "₹2,000" },
        { name: "Under Arms Waxing (Honey / Flavour)", price: "₹100", secondaryPrice: "₹200" },
        { name: "Half Arms Waxing (Honey / Flavour)", price: "₹180", secondaryPrice: "₹300" },
        { name: "Full Arms Waxing (Honey / Flavour)", price: "₹300", secondaryPrice: "₹500" },
        { name: "Half Legs Waxing (Honey / Flavour)", price: "₹300", secondaryPrice: "₹600" },
        { name: "Full Legs Waxing (Honey / Flavour)", price: "₹500", secondaryPrice: "₹800" },
        { name: "Full Body Waxing (Honey / Flavour)", price: "₹1,800", secondaryPrice: "₹2,500" },
        { name: "Brazilian Waxing (Upper Lip / Under Arms)", price: "₹60", secondaryPrice: "₹300" },
        { name: "Brazilian Waxing (Full Face / Bikini)", price: "₹450", secondaryPrice: "₹2,500" },
      ],
    },
    {
      id: "mens-grooming-menu",
      categorySlug: "grooming",
      categoryLabel: "Men's Grooming",
      groupTitle: "Men's Haircuts, Beard, Colour, Scalp & Face Care",
      priceColumnLabel: "Price",
      memberPrivilege: "Member Price: 10% to 20% off",
      rows: [
        { name: "Men's Hair Cut", price: "₹200" },
        { name: "Change of Hair Style (Restyle)", price: "₹250 – ₹300" },
        { name: "Beard Designing", price: "₹150" },
        { name: "Clean Shave", price: "₹100" },
        { name: "Hair Wash & Conditioning", price: "₹100" },
        { name: "Men's Global Hair Color", price: "₹650" },
        { name: "Men's Ammonia-Free Coloring", price: "₹750" },
        { name: "Men's Fashion Color", price: "₹800" },
        { name: "Men's Highlights / Per Streak", price: "₹1,000 / ₹150" },
        { name: "Men's Head Massage", price: "₹400" },
        { name: "Men's Dandruff Scalp Treatment", price: "₹600" },
        { name: "Men's Classic Hair Spa", price: "₹750" },
        { name: "Men's Hair Fall Treatment", price: "₹1,000" },
        { name: "Men's Dandruff Treatment Spa", price: "₹1,200" },
        { name: "Men's Keratin Hair Spa", price: "₹1,200" },
        { name: "Men's Classic / Fruit / Detan Clean Up", price: "₹500 / ₹600 / ₹900" },
        { name: "Men's O3+ Clean Up", price: "₹1,000" },
      ],
    },
    {
      id: "nails-and-spa-menu",
      categorySlug: "nails",
      categoryLabel: "Nails & Spa",
      groupTitle: "Manicures, Pedicures, Spa Combos & Nail Extensions",
      priceColumnLabel: "Single",
      secondaryColumnLabel: "Pedi + Mani Combo",
      memberPrivilege: "Member Price: 10% to 15% off",
      rows: [
        { name: "Nail Polish Application", price: "₹75" },
        { name: "Cut & File", price: "₹100" },
        { name: "Hand Massage / Foot Massage", price: "₹400", secondaryPrice: "₹500" },
        { name: "Classic Manicure / Pedicure", price: "₹400 / ₹600", secondaryPrice: "₹850" },
        { name: "Spa Manicure / Pedicure", price: "₹500 / ₹700", secondaryPrice: "₹1,050" },
        { name: "Chocolate Manicure / Pedicure", price: "₹500 / ₹800", secondaryPrice: "₹1,150" },
        { name: "Paraffin Manicure / Pedicure", price: "₹500 / ₹800", secondaryPrice: "₹1,150" },
        { name: "Crystal Spa Manicure / Pedicure", price: "₹700 / ₹1,000", secondaryPrice: "₹1,350" },
        { name: "Gel Nail Extensions & Custom Art", price: "Starts from ₹1,499" },
      ],
    },
    {
      id: "bridal-and-makeup-menu",
      categorySlug: "bridal",
      categoryLabel: "Bridal & Makeup",
      groupTitle: "Bridal Packages, Party Makeup & Saree Draping",
      priceColumnLabel: "Price",
      rows: [
        {
          name: "Bridal Premium Pre-Bridal Package (Skin Brightening, Waxing, Hair Spa, Body Brightening, Spa Manicure, Spa Pedicure, Hair Wash & Blow Dry)",
          price: "₹6,000",
        },
        {
          name: "Bridal Make Up Package (Bridal Make Up, Hair Styling & Saree Draping)",
          price: "₹8,000",
        },
        { name: "Party Makeup", price: "₹2,500" },
        { name: "Light / Occasion Makeup", price: "₹1,500" },
        { name: "Saree Draping", price: "Starts from ₹500" },
      ],
    },
    {
      id: "makeup-and-occasion-menu",
      categorySlug: "makeup",
      categoryLabel: "Makeup",
      groupTitle: "Party Makeup, Occasion Makeup & Event Styling",
      priceColumnLabel: "Price",
      rows: [
        { name: "Light / Occasion Makeup", price: "₹1,500" },
        { name: "Party Makeup", price: "₹2,500" },
        { name: "Saree Draping", price: "Starts from ₹500" },
        { name: "Wash & Blow Dry (Medium / Long)", price: "₹650 / ₹600" },
        { name: "Tongs / Hot Rollers (Medium / Long)", price: "₹750 / ₹700" },
      ],
    },
  ] as PriceTableGroup[],
  gallery: [
    {
      id: "gal-interior-main",
      title: "B★STAR Salon Styling Floor — Stylo Plaza, TC Palya Main Road",
      caption:
        "Genuine interior photograph of B★STAR Unisex Salon overlooking TC Palya Main Road at Stylo Plaza Building, Battarahalli.",
      category: "Salon Interior",
      image: "/images/salon/salon-interior-real.jpg",
      aspect: "tall",
      isGenuineInterior: true,
    },
    {
      id: "gal-chair-waves",
      title: "Soft Layered Waves & Salon Chair Finish",
      caption: "Volume blow-dry and glossy wave styling at the B★STAR styling station.",
      category: "Hair Transformations",
      image: "/images/salon/hero-bstar-salon.jpg",
      aspect: "tall",
    },
    {
      id: "gal-balayage",
      title: "Dimensional Caramel Balayage & Silk Finish",
      caption: "Hand-painted caramel ribbons blended seamlessly for low-maintenance grow-out.",
      category: "Hair Transformations",
      image: "/images/salon/hair-balayage-waves.jpg",
      aspect: "wide",
    },
    {
      id: "gal-bridal-muhurtham",
      title: "Traditional Bridal Makeup & Jewellery Styling",
      caption: "Long-wear HD bridal makeup paired with silk saree and traditional jewellery.",
      category: "Bridal & Makeup",
      image: "/images/salon/service-bridal-makeup.jpg",
      aspect: "wide",
    },
    {
      id: "gal-keratin-sleek",
      title: "Mirror-Smooth Keratin & Hair Smoothening",
      caption: "Frizz-free alignment designed for Bengaluru's humid weather.",
      category: "Hair Transformations",
      image: "/images/salon/service-hair-smoothening.jpg",
      aspect: "square",
    },
    {
      id: "gal-hydrafacial",
      title: "7-Step HydraFacial Pore Purification",
      caption: "Deep hydration and gentle extraction for a calm, luminous complexion.",
      category: "Skin & Beauty",
      image: "/images/salon/skin-hydrafacial.jpg",
      aspect: "wide",
    },
    {
      id: "gal-mens-textured",
      title: "Men's Textured Crop & Taper Fade",
      caption: "Clean scissor-over-comb top paired with a sharp side taper.",
      category: "Men's Grooming",
      image: "/images/salon/service-mens-grooming.jpg",
      aspect: "tall",
    },
    {
      id: "gal-feathered-layers",
      title: "Feathered Face-Framing Layers & Blowout",
      caption: "Bouncy layered cut crafted to add natural movement and lift.",
      category: "Hair Transformations",
      image: "/images/salon/hair-layered-cut.jpg",
      aspect: "wide",
    },
    {
      id: "gal-gold-facial",
      title: "24K Gold & Chocolate Radiance Facials",
      caption: "Nourishing gold and antioxidant facial rituals for festive and pre-bridal glow.",
      category: "Skin & Beauty",
      image: "/images/salon/skin-gold-facial.jpg",
      aspect: "tall",
    },
    {
      id: "gal-nails-spa",
      title: "Classic & Crystal Spa Manicure Ritual",
      caption: "Soothing soak, cuticle care, and deep moisture for hands and nails.",
      category: "Nails & Spa",
      image: "/images/salon/nails-classic-manicure.jpg",
      aspect: "wide",
    },
    {
      id: "gal-foot-massage",
      title: "Relaxing Foot & Leg Reflexology Spa",
      caption: "Restorative pressure-point massage and aromatherapy oils for tired feet.",
      category: "Nails & Spa",
      image: "/images/salon/nails-massage.jpg",
      aspect: "tall",
    },
    {
      id: "gal-curls-spa",
      title: "Restorative Hair Spa & Scalp Wash",
      caption: "Deep conditioning hair spa restoring bounce and scalp comfort.",
      category: "Hair Transformations",
      image: "/images/salon/hair-spa-wash.jpg",
      aspect: "square",
    },
    {
      id: "gal-mens-shears",
      title: "Executive Beard & Scissor Detailing",
      caption: "Tailored men's haircut (₹200) and beard designing (₹150).",
      category: "Men's Grooming",
      image: "/images/salon/grooming-beard-styling.jpg",
      aspect: "tall",
    },
    {
      id: "gal-party-glam",
      title: "Evening Party & Occasion Makeup",
      caption: "Luminous evening makeup (₹2,500) and soft occasion glam crafted for celebrations.",
      category: "Bridal & Makeup",
      image: "/images/salon/party-makeup.jpg",
      aspect: "wide",
    },
    {
      id: "gal-threading-brows",
      title: "Precision Eyebrow Threading & Shaping",
      caption: "Clean, symmetrical arch shaping tailored to facial proportions.",
      category: "Skin & Beauty",
      image: "/images/salon/beauty-threading.jpg",
      aspect: "square",
    },
    {
      id: "gal-chocolate-eye-care",
      title: "Chocolate Facial & Eye Rejuvenation",
      caption: "Targeted under-eye refresh and soothing antioxidant mask therapy.",
      category: "Skin & Beauty",
      image: "/images/salon/skin-chocolate-facial.jpg",
      aspect: "square",
    },
    {
      id: "gal-kids-haircut",
      title: "Gentle Kids Haircut & Family Styling",
      caption: "Patient, comfortable children's haircuts (₹250) in a welcoming studio.",
      category: "Hair Transformations",
      image: "/images/salon/hair-kids-cut.jpg",
      aspect: "square",
    },
    {
      id: "gal-dual-tone",
      title: "Creative Fashion Colour & Highlights",
      caption: "Custom-toned colour placement by senior B★STAR colourists.",
      category: "Hair Transformations",
      image: "/images/salon/service-colour-treatment.jpg",
      aspect: "tall",
    },
  ],
  generalFaqs: [
    {
      question: "Where is B★STAR Unisex Salon located and what are the landmarks?",
      answer:
        "B★STAR Unisex Salon is located at No. 140, Stylo Plaza Building, above Krishna Sagar Hotel, next to Kanti Sweets, at Anandapura Bus Stop on TC Palya Main Road, Battarahalli, Bengaluru, Karnataka 560036.",
    },
    {
      question: "What are the opening hours of B★STAR Unisex Salon?",
      answer:
        "We are open every day from Monday to Sunday, 9:00 AM to 9:00 PM.",
    },
    {
      question: "How can I book an appointment at B★STAR Salon?",
      answer:
        "You can request your preferred service, date, and time through our Book Appointment page (/book), send a pre-filled message on WhatsApp (+91 99029 49549), or call the salon directly at +91 99029 49549. Our salon desk confirms available timings directly with you.",
    },
    {
      question: "What services and prices does B★STAR Unisex Salon offer?",
      answer:
        "We offer hair, skin, men's grooming, nails, spa, and bridal services with transparent pricing: Men's Haircuts are ₹200, Women's Basic Haircuts start at ₹550, Global Hair Color starts at ₹2,600, Keratin Treatment is ₹5,000–₹6,000, Cleanups start at ₹450, O3+ & HydraFacials are ₹3,000–₹4,000, Manicures start at ₹400, Pre-Bridal Packages are ₹6,000, and Bridal Makeup with Hair & Saree Draping is ₹8,000.",
    },
    {
      question: "Which areas in East Bengaluru does B★STAR Salon serve?",
      answer:
        "From our Stylo Plaza studio on TC Palya Main Road, we welcome regular clients from Battarahalli, Anandapura, TC Palya, KR Puram (Krishnarajapura), Ramamurthy Nagar, NRI Layout, Medahalli, and Kalkere.",
    },
    {
      question: "What is B★STAR Unisex Salon's Google review rating?",
      answer:
        "B★STAR Unisex Salon holds a 4.4 out of 5 rating across 353 customer reviews on Google Business Profile, with clients frequently mentioning haircuts, highlights, facials, pedicures, relaxing head massages, and clean salon hygiene.",
    },
  ],
  whyChooseUs: [
    {
      title: "Serving East Bengaluru Since 2007",
      description:
        "Nearly two decades of consistent hair, skin, grooming, and bridal care from our Stylo Plaza studio on TC Palya Main Road.",
      icon: "Sparkles",
    },
    {
      title: "Transparent Ratecard Pricing",
      description:
        "Clear, itemized prices for men's and women's services—with Medium and Long hair rates shared upfront before your service starts.",
      icon: "ShieldCheck",
    },
    {
      title: "Clean Tools & Calm Environment",
      description:
        "Sanitised combs and clippers, fresh towels, single-use waxing strips, and an air-conditioned salon floor overlooking TC Palya Main Road.",
      icon: "Coffee",
    },
    {
      title: "4.4★ Rated on Google (353 Reviews)",
      description:
        "Trusted by families, working professionals, and brides across Battarahalli, Anandapura, TC Palya, and KR Puram.",
      icon: "Star",
    },
  ],
};
