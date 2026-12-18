export interface DeliveryZone {
  name: string;
  etaMinutes: number;
  slug: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

const DEFAULT_PRODUCTION_URL = "https://www.vapestoreinchennai.com";
const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_PRODUCTION_URL;

function resolveSiteUrl(raw: string): {
  url: string;
  isProductionConfigured: boolean;
} {
  if (!raw) {
    return {
      url: "http://localhost:3000",
      isProductionConfigured: false,
    };
  }
  try {
    const parsed = new URL(raw);
    const isLocal =
      parsed.hostname === "localhost" ||
      parsed.hostname === "127.0.0.1" ||
      parsed.hostname === "example.com";
    return {
      url: parsed.origin,
      isProductionConfigured: parsed.protocol === "https:" && !isLocal,
    };
  } catch {
    return {
      url: "http://localhost:3000",
      isProductionConfigured: false,
    };
  }
}

const siteResolution = resolveSiteUrl(RAW_SITE_URL);

export const SEO_CONFIG = {
  siteUrl: siteResolution.url,
  isProductionDomainConfigured: siteResolution.isProductionConfigured,
  brandName: "Vape Shop Chennai",
  shortBrand: "VAPE SHOP",
  brandSubtext: "CHENNAI",
  locale: "en_IN",
  language: "en-IN",
  region: "Tamil Nadu",
  city: "Chennai",
  alternateCity: "Madras",
  country: "IN",
  currency: "INR",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "919358279628",
  businessEmail: process.env.NEXT_PUBLIC_BUSINESS_EMAIL?.trim() || "",
  businessPhone:
    process.env.NEXT_PUBLIC_BUSINESS_PHONE?.trim() || "+919358279628",
  displayPhone: "9358279628",
  dynamicSiteSlug: "vape-shop-chennai-najir",
  dynamicApiUrl:
    "https://analog-mediumvioletred-starling-21.hostingersite.com/api/public/sites/vape-shop-chennai-najir",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  defaultTitle:
    "Vape Shop Chennai | 100% Authentic Vapes & 30-Min Express Delivery",
  defaultDescription:
    "Order 100% authentic disposable vapes, pod kits, coils & nicotine salts in Chennai. Same-day 30–60 min discreet delivery across T. Nagar, Anna Nagar, Adyar & OMR.",
  ogImagePath: "/opengraph-image",
  heroBannerCandidates: [
    "public/images/hero-banner.webp",
    "public/images/hero-banner.jpg",
    "public/images/hero-banner.png",
  ],
  announcementText:
    "Same Day Express Delivery in Chennai (Within 30-60 Mins) • 100% Original Authentic",
  deliveryHours: "10:00 AM – 11:30 PM Daily",
  topBrands: [
    "Elf Bar Disposable Vapes (BC5000, AF5000)",
    "Lost Mary Turbo Vapes (MT35000, BM6000)",
    "Uwell Caliburn Pod Kits (G3 Pro, G4, KOKO)",
    "Vaporesso Pod Systems (XROS 3, Armour G, GTX)",
    "Geekvape Aegis Series (B60 Boost 2 60W)",
    "Nasty Bolt 50K Hyper Puff Series",
    "VOOPOO Argus & VMATE Gift Sets",
    "iGET 10000 Puffs Disposable Pods",
    "Pod Salt UK Nicotine Salts (30ml)",
  ],
  categoriesList: [
    "High-Puff Disposable Vapes (5K to 50K)",
    "Refillable Pod Mod Kits & Systems",
    "Nicotine Salt E-Liquids (20mg, 50mg)",
    "Freebase Sub-Ohm E-Liquids",
    "Original Mesh Replacement Coils",
    "Leak-Proof Refillable Pod Cartridges",
    "Starter Vape Kits for Adults",
    "Dual Flavor & Boost Mode Devices",
  ],
  expressHubs: [
    "Vape Delivery T. Nagar & Pondy Bazaar (600017)",
    "Vape Shop Anna Nagar & Mogappair (600040)",
    "Vape Delivery Adyar & Besant Nagar (600020)",
    "Vape Store Velachery & Madipakkam (600042)",
    "Vape Shop OMR, Sholinganallur & Navalur",
    "Same-Day Delivery Mylapore & Alwarpet (600004)",
    "Vape Delivery ECR & Thiruvanmiyur (600041)",
    "Vape Delivery Porur, Guindy & Valasaravakkam",
    "Vape Shop Perambur, Kolathur & Ambattur",
    "Vape Delivery Tambaram, Chromepet & Pallavaram",
  ],
  trendingSearches: [
    "Buy Vapes Online Chennai",
    "Vape Shop Near Me Chennai",
    "Vape Shop in T. Nagar 600017",
    "Vape Delivery Anna Nagar & Mogappair",
    "Disposable Vapes OMR Sholinganallur",
    "Vape Store Adyar & Besant Nagar",
    "Same Day Vape Delivery Velachery",
    "Vape Shop Perambur & Kolathur",
    "Vape Delivery Ambattur & Korattur",
    "Vape Store Madipakkam & Pallikaranai",
    "Vape Delivery Tambaram & Pallavaram",
    "Elfbar BC5000 Chennai Price",
    "IGET Move B50000 Chennai",
    "IQOS ILUMA i Prime Chennai",
    "Uwell Caliburn Pod Kit Chennai",
    "Lost Mary MT35000 Chennai",
    "Discreet Vape Delivery Tamil Nadu",
    "100% Genuine Scannable Vapes",
  ],
} as const;

export const DELIVERY_ZONES: DeliveryZone[] = [
  { name: "T. Nagar", etaMinutes: 20, slug: "t-nagar" },
  { name: "Anna Nagar", etaMinutes: 25, slug: "anna-nagar" },
  { name: "Nungambakkam", etaMinutes: 20, slug: "nungambakkam" },
  { name: "Adyar & Besant Nagar", etaMinutes: 25, slug: "adyar-besant-nagar" },
  { name: "Velachery", etaMinutes: 30, slug: "velachery" },
  { name: "Mylapore & Alwarpet", etaMinutes: 25, slug: "mylapore-alwarpet" },
  { name: "OMR & Sholinganallur", etaMinutes: 35, slug: "omr-sholinganallur" },
  { name: "Porur & Guindy", etaMinutes: 30, slug: "porur-guindy" },
  { name: "ECR (East Coast Road)", etaMinutes: 35, slug: "ecr-chennai" },
  { name: "Thiruvanmiyur", etaMinutes: 30, slug: "thiruvanmiyur" },
  { name: "Kilpauk & Egmore", etaMinutes: 25, slug: "kilpauk-egmore" },
  { name: "Vadapalani", etaMinutes: 25, slug: "vadapalani" },
  { name: "Tambaram & Chromepet", etaMinutes: 40, slug: "tambaram-chromepet" },
];

export const FAQS: FaqItem[] = [
  {
    question: "Which is the best and most trusted vape shop in Chennai?",
    answer:
      "Vape Shop Chennai is recognized for 100% authentic devices with scannable manufacturer QR codes, 30–60 minute rapid doorstep delivery, and full coverage across T. Nagar, Anna Nagar, Adyar, Velachery, OMR, and ECR.",
  },
  {
    question: "How fast is same-day vape delivery in Chennai?",
    answer:
      "Orders placed on WhatsApp are dispatched immediately from our nearest Chennai express hub and typically arrive within 30 to 60 minutes depending on your locality (20–25 mins for T. Nagar, Nungambakkam, and Anna Nagar).",
  },
  {
    question: "How can I verify that my vape device is 100% original?",
    answer:
      "Every sealed box includes an official brand scratch-off hologram and QR security sticker. You can scan the QR code directly on the manufacturer's official verification portal before opening.",
  },
  {
    question: "Is the packaging discreet and tamper-evident?",
    answer:
      "Yes. All orders are packed in plain, unbranded, tamper-evident outer packaging with zero product labels visible on the outside to ensure complete privacy at offices, apartments, and gated communities.",
  },
  {
    question: "What payment methods do you accept in Chennai?",
    answer:
      "We support convenient UPI on delivery, cash on delivery (COD), and instant UPI pre-payment once your order is confirmed on WhatsApp.",
  },
  {
    question: "What is the minimum age requirement to order?",
    answer:
      "All vaping products, pod systems, and nicotine salts are strictly for adult customers aged 21+ only. Age verification may be requested at the time of delivery.",
  },
];

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SEO_CONFIG.whatsappNumber.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  if (!cleanNumber) {
    return "#contact";
  }
  return `https://wa.me/${cleanNumber}?text=${encoded}`;
}
