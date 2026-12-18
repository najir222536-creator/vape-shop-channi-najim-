export interface ChennaiHub {
  slug: string;
  name: string;
  eta: string;
  routeLabel: string;
  description: string;
  pincodes: string[];
  keyAreas: string;
}

export type BlogCategory =
  | "Buying Guides"
  | "Device Reviews"
  | "Chennai Delivery"
  | "E-Liquids";

export interface BlogPost {
  id: number;
  slug: string;
  date: string;
  readTime: string;
  category: BlogCategory;
  title: string;
  summary: string;
  bullets: string[];
}

export const CHENNAI_HUBS: ChennaiHub[] = [
  {
    slug: "t-nagar",
    name: "T. Nagar",
    eta: "20–30 Minutes",
    routeLabel: "T. Nagar & Pondy Bazaar Express Hub",
    description:
      "Fastest Central Chennai dispatch route for T. Nagar streets, Pondy Bazaar, and nearby residences with QR-verified factory-sealed stock.",
    pincodes: ["600017"],
    keyAreas: "Pondy Bazaar, Usman Road, Panagal Park, GN Chetty Road",
  },
  {
    slug: "anna-nagar",
    name: "Anna Nagar",
    eta: "25–35 Minutes",
    routeLabel: "Anna Nagar East & West Dispatch Line",
    description:
      "Dedicated North-Central Chennai rider coverage for Anna Nagar blocks, Tower Park, and adjoining Thirumangalam & Mogappair.",
    pincodes: ["600040", "600102"],
    keyAreas: "2nd Avenue, Tower Park, VR Chennai, Thirumangalam",
  },
  {
    slug: "nungambakkam",
    name: "Nungambakkam",
    eta: "20–30 Minutes",
    routeLabel: "Nungambakkam & Kodambakkam Hub",
    description:
      "Rapid central delivery covering Nungambakkam offices, Khader Nawaz Khan Road cafes, and nearby residences in plain tamper-evident packs.",
    pincodes: ["600034", "600006"],
    keyAreas: "KNK Road, Sterling Road, Valluvar Kottam, Greams Road",
  },
  {
    slug: "adyar-besant-nagar",
    name: "Adyar & Besant Nagar",
    eta: "25–35 Minutes",
    routeLabel: "Adyar & Elliot's Beach Express Line",
    description:
      "South Chennai express dispatch covering Adyar avenues, IIT Madras gate, and Besant Nagar coastal neighborhoods.",
    pincodes: ["600020", "600090"],
    keyAreas: "LB Road, Gandhi Nagar, Elliot's Beach, Indira Nagar",
  },
  {
    slug: "velachery",
    name: "Velachery",
    eta: "30–40 Minutes",
    routeLabel: "Velachery & Taramani Link Hub",
    description:
      "Reliable same-day delivery across Velachery residential enclaves, Phoenix Marketcity zone, and Taramani IT corridor.",
    pincodes: ["600042", "600113"],
    keyAreas: "Velachery Bypass, Phoenix Marketcity, Vijayanagar, Taramani",
  },
  {
    slug: "mylapore-alwarpet",
    name: "Mylapore & Alwarpet",
    eta: "25–35 Minutes",
    routeLabel: "Mylapore, Alwarpet & RA Puram Hub",
    description:
      "Central-South dispatch route serving Alwarpet, Boat Club Road, Mylapore, and RA Puram with discreet doorstep handoff.",
    pincodes: ["600004", "600018", "600028"],
    keyAreas: "Luz Corner, Boat Club Road, TTK Road, Santhome",
  },
  {
    slug: "omr-sholinganallur",
    name: "OMR & Sholinganallur",
    eta: "35–45 Minutes",
    routeLabel: "OMR IT Corridor Express Line",
    description:
      "Dedicated IT-corridor rider network covering Perungudi, Thoraipakkam, Karapakkam, and Sholinganallur tech parks.",
    pincodes: ["600096", "600097", "600119"],
    keyAreas: "Perungudi, Thoraipakkam, Karapakkam, Sholinganallur",
  },
  {
    slug: "porur-guindy",
    name: "Porur & Guindy",
    eta: "30–40 Minutes",
    routeLabel: "Guindy Industrial & Porur Hub",
    description:
      "West-South Chennai express coverage for Guindy, Olympia Tech Park, Ramapuram, and Porur residential communities.",
    pincodes: ["600032", "600116"],
    keyAreas: "Kathipara, Olympia Tech Park, Ramapuram, Porur Junction",
  },
  {
    slug: "ecr-chennai",
    name: "ECR (East Coast Road)",
    eta: "35–45 Minutes",
    routeLabel: "Thiruvanmiyur to Neelankarai ECR Line",
    description:
      "Coastal express dispatch along ECR covering Palavakkam, Kottivakkam, Neelankarai, and Injambakkam.",
    pincodes: ["600041", "600115"],
    keyAreas: "Kottivakkam, Palavakkam, Neelankarai, Injambakkam",
  },
  {
    slug: "thiruvanmiyur",
    name: "Thiruvanmiyur",
    eta: "25–35 Minutes",
    routeLabel: "Thiruvanmiyur & Kotturpuram Hub",
    description:
      "Quick South Chennai delivery for Thiruvanmiyur, Kalakshetra Colony, and Kotturpuram apartments.",
    pincodes: ["600041", "600085"],
    keyAreas: "Kalakshetra Colony, Valmiki Nagar, LB Road, Kotturpuram",
  },
  {
    slug: "kilpauk-egmore",
    name: "Kilpauk & Egmore",
    eta: "25–35 Minutes",
    routeLabel: "Kilpauk, Chetpet & Egmore Hub",
    description:
      "Central-North dispatch covering Kilpauk Garden Road, Chetpet, Purasawalkam, and Egmore.",
    pincodes: ["600010", "600008", "600031"],
    keyAreas: "Kilpauk Garden Road, Chetpet, Egmore, Purasawalkam",
  },
  {
    slug: "vadapalani-ashok-nagar",
    name: "Vadapalani & Ashok Nagar",
    eta: "25–35 Minutes",
    routeLabel: "Vadapalani, KK Nagar & Ashok Nagar Hub",
    description:
      "West Chennai express delivery serving Vadapalani, Forum Mall area, Ashok Pillar, and KK Nagar.",
    pincodes: ["600026", "600083", "600078"],
    keyAreas: "Arcot Road, Forum Vijaya Mall, Ashok Pillar, KK Nagar",
  },
  {
    slug: "tambaram-chromepet",
    name: "Tambaram & Chromepet",
    eta: "40–55 Minutes",
    routeLabel: "GST Road South Express Line",
    description:
      "Extended South Chennai dispatch covering Guindy Airport corridor, Pallavaram, Chromepet, and Tambaram.",
    pincodes: ["600043", "600044", "600045"],
    keyAreas: "Pallavaram, Chromepet, Tambaram Sanatorium, East Tambaram",
  },
  {
    slug: "royapettah-triplicane",
    name: "Royapettah & Marina",
    eta: "25–35 Minutes",
    routeLabel: "Royapettah, Gopalapuram & Marina Hub",
    description:
      "Fast central dispatch serving Express Avenue area, Gopalapuram, Royapettah, and Santhome.",
    pincodes: ["600014", "600086"],
    keyAreas: "Express Avenue, Gopalapuram, Whites Road, Royapettah",
  },
  {
    slug: "kodambakkam-saidapet",
    name: "Kodambakkam & Saidapet",
    eta: "20–30 Minutes",
    routeLabel: "Kodambakkam, West Mambalam & Saidapet Hub",
    description:
      "Quick central-west delivery covering Kodambakkam, West Mambalam, and Saidapet residential lanes.",
    pincodes: ["600024", "600033", "600015"],
    keyAreas: "Arcot Road, Liberty, West Mambalam, Little Mount",
  },
  {
    slug: "perambur-kolathur",
    name: "Perambur & Kolathur",
    eta: "30–40 Minutes",
    routeLabel: "North Chennai Perambur & Kolathur Line",
    description:
      "Low-wait North Chennai dispatch route covering Perambur, Kolathur, Villivakkam, and Sembium.",
    pincodes: ["600011", "600099", "600049"],
    keyAreas: "Perambur Barracks Road, Kolathur, Villivakkam, Retteri",
  },
  {
    slug: "ambattur-mogappair",
    name: "Ambattur & Mogappair",
    eta: "30–45 Minutes",
    routeLabel: "Ambattur IT Park & Mogappair Hub",
    description:
      "Dedicated West Chennai express route serving Ambattur Industrial Estate, Mogappair East/West, and Korattur.",
    pincodes: ["600050", "600037", "600080"],
    keyAreas: "Ambattur OT, Mogappair East, Korattur, Padi",
  },
  {
    slug: "madipakkam-pallikaranai",
    name: "Madipakkam & Pallikaranai",
    eta: "30–45 Minutes",
    routeLabel: "South Chennai Velachery–Medavakkam Line",
    description:
      "Fast South Chennai delivery across Madipakkam, Keelkattalai, Pallikaranai, and Medavakkam.",
    pincodes: ["600091", "600100", "600117"],
    keyAreas: "Madipakkam Bazaar, Kamakoti Nagar, Pallikaranai, Medavakkam",
  },
  {
    slug: "navalur-siruseri",
    name: "Navalur & Siruseri OMR",
    eta: "35–50 Minutes",
    routeLabel: "OMR South Tech Corridor Line",
    description:
      "Express dispatch for OMR South gated communities, Navalur, Padur, and Siruseri SIPCOT IT Park.",
    pincodes: ["600130", "603103"],
    keyAreas: "Navalur Marina Mall, Siruseri SIPCOT, Padur, Kelambakkam",
  },
  {
    slug: "royapuram-george-town",
    name: "Royapuram & Parrys",
    eta: "25–35 Minutes",
    routeLabel: "North Harbour, Washermanpet & Parrys Hub",
    description:
      "Reliable North-East Chennai dispatch covering Royapuram, Washermanpet, Sowcarpet, and Parrys.",
    pincodes: ["600013", "600021", "600001"],
    keyAreas: "Royapuram, Washermanpet, Beach Station, Parrys Corner",
  },
  {
    slug: "avadi-poonamallee",
    name: "Avadi & Poonamallee",
    eta: "40–55 Minutes",
    routeLabel: "West Outer Express Line",
    description:
      "Extended West Chennai coverage for Avadi, Thirumullaivoyal, Thiruverkadu, and Poonamallee.",
    pincodes: ["600054", "600062", "600056"],
    keyAreas: "Avadi Market, Thirumullaivoyal, Poonamallee Bypass",
  },
  {
    slug: "porur-valasaravakkam",
    name: "Valasaravakkam & Virugambakkam",
    eta: "25–35 Minutes",
    routeLabel: "Arcot Road West Express Hub",
    description:
      "Rapid delivery across Valasaravakkam, Alwarthirunagar, Virugambakkam, and Saligramam.",
    pincodes: ["600087", "600092", "600093"],
    keyAreas: "Valasaravakkam, Alwarthirunagar, Virugambakkam, Saligramam",
  },
  {
    slug: "chromepet-pallavaram",
    name: "Pallavaram & Pozhichalur",
    eta: "35–45 Minutes",
    routeLabel: "Airport & GST Corridor Hub",
    description:
      "Fast GST Road dispatch covering Chennai Airport zone, Pallavaram, Pammal, and Anakaputhur.",
    pincodes: ["600043", "600075", "600070"],
    keyAreas: "Pallavaram Flyover, Pammal, Pozhichalur, Anakaputhur",
  },
];

export const BLOG_CATEGORIES: BlogCategory[] = [
  "Buying Guides",
  "Device Reviews",
  "Chennai Delivery",
  "E-Liquids",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    slug: "best-disposable-vape-chennai-2026-guide",
    date: "15 Dec 2026",
    readTime: "6 min read",
    category: "Buying Guides",
    title: "Best Disposable Vape in Chennai (2026 Buyer's Guide)",
    summary:
      "Comparing popular authentic disposable vapes available in Chennai by puff capacity, coil technology, USB-C rechargeability, and flavor consistency — including Nasty Bolt 50K and Lost Mary MT35000.",
    bullets: [
      "Always check the scratch-off security hologram and scan the QR code on the official brand verification page.",
      "High-puff USB-C rechargeable devices (25,000–50,000 puff models) maintain steady output until the e-liquid is finished.",
      "Dual-mesh coil architecture delivers cleaner flavor separation and reduces dry hits compared to older wire coils.",
    ],
  },
  {
    id: 2,
    slug: "how-to-verify-original-elfbar-qr-code-chennai",
    date: "14 Dec 2026",
    readTime: "4 min read",
    category: "Buying Guides",
    title: "How to Verify Original Elfbar & Lost Mary QR Codes in Chennai",
    summary:
      "Step-by-step authenticity checklist to spot genuine factory-sealed devices and avoid counterfeit clones before you unbox.",
    bullets: [
      "Scratch the silver security coating on the outer box to reveal the unique 18-digit security code.",
      "Scan the QR code with your phone camera and confirm the URL belongs to the official brand domain.",
      "Verify that the counter shows 'First-time verification' rather than multiple prior scans.",
    ],
  },
  {
    id: 3,
    slug: "30-minute-vape-delivery-chennai-zones-explained",
    date: "13 Dec 2026",
    readTime: "5 min read",
    category: "Chennai Delivery",
    title: "30–60 Minute Same-Day Vape Delivery Across Chennai Explained",
    summary:
      "How our 14 local Chennai express hubs dispatch orders rapidly to T. Nagar, Anna Nagar, Adyar, Velachery, and OMR.",
    bullets: [
      "Central hubs (T. Nagar, Nungambakkam, Anna Nagar) average 20–30 minutes doorstep delivery.",
      "IT corridor riders cover OMR, Perungudi, Thoraipakkam, and Sholinganallur within 35–45 minutes.",
      "All orders ship in plain, unbranded, tamper-evident outer packaging for full privacy.",
    ],
  },
  {
    id: 4,
    slug: "uwell-caliburn-g3-pro-vs-g5-koko-review",
    date: "12 Dec 2026",
    readTime: "5 min read",
    category: "Device Reviews",
    title: "Uwell Caliburn G3 Pro vs Caliburn G5 KOKO: Which Pod Kit Wins?",
    summary:
      "Detailed comparison of battery life, wattage output, dynamic screen UI, and pod compatibility for Chennai pod users.",
    bullets: [
      "Caliburn G3 Pro offers 35W adjustable output and a crisp full-screen dynamic interface.",
      "Caliburn G5 KOKO packs a massive 1600mAh battery in a compact square form factor.",
      "Both kits use Pro-FOCS flavor technology for rich nicotine salt performance.",
    ],
  },
  {
    id: 5,
    slug: "nicotine-salts-vs-freebase-e-liquids-guide",
    date: "11 Dec 2026",
    readTime: "5 min read",
    category: "E-Liquids",
    title: "Nicotine Salts vs Freebase E-Liquids: Choosing the Right Strength",
    summary:
      "Understand 20mg, 35mg, and 50mg nicotine salts versus sub-ohm freebase blends for pod systems and starter kits.",
    bullets: [
      "Nicotine salts (Pod Salt, Elfliq, Nasty Salt) deliver a smoother throat hit at higher strengths.",
      "Pair 50VG/50PG nic salts with 0.8Ω–1.2Ω MTL pod cartridges for optimal coil longevity.",
      "Use lower-resistance sub-ohm coils (0.3Ω–0.6Ω) for thicker freebase e-liquids.",
    ],
  },
  {
    id: 6,
    slug: "elfbar-raya-d3-pro-vs-raya-d2-comparison",
    date: "10 Dec 2026",
    readTime: "4 min read",
    category: "Device Reviews",
    title: "Elfbar Raya D3 Pro 30K vs Raya D2 20K: Key Differences",
    summary:
      "Breaking down puff ratings, power modes, and digital screen features across Elfbar's popular Raya series.",
    bullets: [
      "Raya D3 Pro features 3 adjustable power modes (Lite, Smooth, Turbo) up to 30,000 puffs.",
      "Raya D2 offers a lighter everyday carry with 20,000 puffs and dual-mode switching.",
      "Both feature USB-C fast charging and real-time e-liquid & battery indicators.",
    ],
  },
  {
    id: 7,
    slug: "geekvape-aegis-b60-boost-2-chennai-review",
    date: "09 Dec 2026",
    readTime: "5 min read",
    category: "Device Reviews",
    title: "Geekvape B60 (Aegis Boost 2) 60W Review: Built for Durability",
    summary:
      "Why the IP68 tri-proof Geekvape B60 remains a top pick for adult vapers seeking a rugged, leak-resistant pod mod.",
    bullets: [
      "IP68 water, dust, and shock resistance handles Chennai's humid coastal weather effortlessly.",
      "2000mAh built-in battery supports up to 60W output with AS-Chip 3.0 smart mode.",
      "Top-airflow leakproof pod design prevents messy e-liquid condensation.",
    ],
  },
  {
    id: 8,
    slug: "discreet-vape-delivery-office-apartments-chennai",
    date: "08 Dec 2026",
    readTime: "3 min read",
    category: "Chennai Delivery",
    title: "How Discreet Packaging Works for Office & Apartment Deliveries",
    summary:
      "What to expect when ordering to tech parks on OMR, Guindy offices, or gated communities in Anna Nagar and Adyar.",
    bullets: [
      "Every parcel is sealed in plain unbranded packaging with zero external product branding.",
      "Tamper-evident security tape ensures your box arrives unopened.",
      "Pay conveniently via UPI on delivery or cash after inspecting the outer seal.",
    ],
  },
  {
    id: 9,
    slug: "nasty-bolt-50k-hyper-puff-twin-flavor-review",
    date: "07 Dec 2026",
    readTime: "4 min read",
    category: "Device Reviews",
    title: "Nasty Bolt 50K Hyper Puff Review: Dual Flavors in One Device",
    summary:
      "Testing the 50,000-puff Nasty Bolt Twin Flavors edition with Watermelon Ice and Blueberry Ice switchable chambers.",
    bullets: [
      "Instant flavor toggle lets you switch profiles without carrying two devices.",
      "High-capacity rechargeable battery paired with dual mesh coils.",
      "Consistent cooling finish ideal for Chennai's warm climate.",
    ],
  },
  {
    id: 10,
    slug: "voopoo-argus-g2-mini-vs-vaporesso-xros-5",
    date: "06 Dec 2026",
    readTime: "5 min read",
    category: "Device Reviews",
    title: "VOOPOO Argus G2 Mini vs Vaporesso XROS 5: Best Refillable Pod",
    summary:
      "Comparing top-fill leakproof pod cartridges, COREX heating, and battery endurance for daily Chennai commuters.",
    bullets: [
      "VOOPOO Argus Top Fill V2 pods hold 3ml and resist leaking even in warm pockets.",
      "Vaporesso XROS 5 introduces upgraded COREX 3.0 heating for faster ramp-up.",
      "Both devices charge rapidly via USB-C and support MTL to RDL airflow.",
    ],
  },
  {
    id: 11,
    slug: "how-to-prevent-pod-leaking-humid-chennai-weather",
    date: "05 Dec 2026",
    readTime: "4 min read",
    category: "Buying Guides",
    title: "5 Tips to Prevent Pod Leaking in Chennai's Humid Weather",
    summary:
      "Simple maintenance habits that keep your Uwell Caliburn, Vaporesso XROS, or VOOPOO Argus pods dry and flavorful.",
    bullets: [
      "Avoid leaving refillable pods inside parked cars under direct sunlight.",
      "Fill pods to 80–85% capacity rather than overfilling to maintain vacuum pressure.",
      "Wipe pod contacts weekly with a dry tissue to keep airflow sensors responsive.",
    ],
  },
  {
    id: 12,
    slug: "pod-salt-uk-vs-elfliq-ice-king-e-liquid-guide",
    date: "04 Dec 2026",
    readTime: "4 min read",
    category: "E-Liquids",
    title: "Pod Salt UK vs Elfliq Ice King: Top Imported Nicotine Salts",
    summary:
      "Flavor accuracy, throat hit smoothness, and coil life compared between UK-formulated Pod Salt and Elf Bar's Elfliq.",
    bullets: [
      "Pod Salt Classic Tobacco offers an authentic, balanced tobacco profile for switchers.",
      "Elfliq Ice King mirrors popular Elfbar disposable flavors in a 30ml bottle.",
      "Refillable pod + nic salt bottles reduce monthly vaping costs significantly.",
    ],
  },
  {
    id: 13,
    slug: "lost-mary-mt35000-turbo-vs-nera-fullview-70k",
    date: "03 Dec 2026",
    readTime: "4 min read",
    category: "Device Reviews",
    title: "Lost Mary MT35000 Turbo vs Nera FullView 70K: Which to Pick?",
    summary:
      "Comparing compact pocketability against ultra-high 70,000 puff capacity and curved full-view screens.",
    bullets: [
      "MT35000 Turbo balances compact grip with crisp Pineapple Lime flavor output.",
      "Nera FullView 70000 is built for maximum longevity with a curved smart display.",
      "Both include battery and e-liquid level indicators to eliminate guesswork.",
    ],
  },
  {
    id: 14,
    slug: "al-fakher-crown-bar-40k-megamax-shisha-guide",
    date: "02 Dec 2026",
    readTime: "4 min read",
    category: "Device Reviews",
    title: "Al Fakher Crown Bar 40K MegaMax: Authentic Shisha Draw",
    summary:
      "Why hookah enthusiasts in Chennai love the Al Fakher 40K MegaMax for smooth direct-to-lung clouds.",
    bullets: [
      "Engineered for airy DTL draws reminiscent of classic lounge shisha.",
      "40,000-puff capacity with rich, layered flavor formulations.",
      "Sleek leather-accented finish with USB-C rechargeability.",
    ],
  },
  {
    id: 15,
    slug: "when-to-replace-vape-coil-or-pod-cartridge",
    date: "01 Dec 2026",
    readTime: "3 min read",
    category: "Buying Guides",
    title: "When Should You Replace Your Vape Coil or Pod Cartridge?",
    summary:
      "Recognize the early signs of coil wear so you always enjoy clean flavor without burnt hits.",
    bullets: [
      "Muted flavor or a slightly toasted aftertaste signals caramelized sweetener buildup.",
      "Most mesh pod cartridges (Caliburn G3, Argus V2, Geekvape Q) last 10–14 days.",
      "Always prime a new pod for 5–10 minutes after filling before taking your first puff.",
    ],
  },
  {
    id: 16,
    slug: "iget-move-b50000-vs-iget-astro-b18000",
    date: "30 Nov 2026",
    readTime: "4 min read",
    category: "Device Reviews",
    title: "iGET Move B50000 vs iGET Astro B18000: Full Comparison",
    summary:
      "Comparing iGET's newest smart-screen disposable devices for flavor intensity, battery life, and value in Chennai.",
    bullets: [
      "iGET Move B50000 delivers up to 50,000 puffs with an intuitive digital readout.",
      "iGET Astro B18000 offers a slim, lightweight 18,000-puff body with dual mesh coils.",
      "Every iGET box carries a verifiable anti-counterfeit sticker.",
    ],
  },
  {
    id: 17,
    slug: "chennai-upi-cod-payment-guide-for-express-orders",
    date: "29 Nov 2026",
    readTime: "3 min read",
    category: "Chennai Delivery",
    title: "UPI on Delivery & Cash on Delivery: Safe Ordering in Chennai",
    summary:
      "How our WhatsApp order confirmation and doorstep payment workflow keeps your checkout fast and transparent.",
    bullets: [
      "Confirm stock and exact ETA for your Chennai pin code on WhatsApp before dispatch.",
      "Pay via GPay, PhonePe, Paytm UPI, or Cash when the rider arrives.",
      "No hidden delivery surcharges on verified local hub orders.",
    ],
  },
  {
    id: 18,
    slug: "geek-bar-burj-80000-vs-clr-50k-overview",
    date: "28 Nov 2026",
    readTime: "4 min read",
    category: "Device Reviews",
    title: "Geek Bar Burj 80000 vs Geek Bar CLR 25K/50K Overview",
    summary:
      "Exploring ultra-high capacity disposable engineering from Geek Bar now stocked in Chennai.",
    bullets: [
      "Geek Bar Burj 80000 pushes longevity to 80,000 puffs with a luxury display.",
      "Geek Bar CLR 25K/50K lets you toggle between 25K Boost and 50K Regular modes.",
      "Both use precision mesh heating for smooth vapor from first puff to last.",
    ],
  },
  {
    id: 19,
    slug: "starter-vape-kit-guide-for-adult-beginners",
    date: "27 Nov 2026",
    readTime: "5 min read",
    category: "Buying Guides",
    title: "Best Starter Vape Kits for Adult Beginners in Chennai",
    summary:
      "Comparing JUUL Starter Kit, Vaporesso GTX ONE, and Uwell Caliburn Classic for simple, fuss-free daily use.",
    bullets: [
      "Pre-filled pod kits like JUUL require zero e-liquid refilling or coil swaps.",
      "Refillable auto-draw pods like Caliburn Classic offer great flavor and low running cost.",
      "Adjustable wattage kits like GTX ONE 40W let you fine-tune warmth and airflow.",
    ],
  },
  {
    id: 20,
    slug: "age-21-verification-and-responsible-vaping-policy",
    date: "26 Nov 2026",
    readTime: "3 min read",
    category: "Chennai Delivery",
    title: "21+ Age Verification & Responsible Vaping Standards in Chennai",
    summary:
      "Our strict commitment to adult-only (21+) sales, authentic manufacturer sourcing, and transparent product labeling.",
    bullets: [
      "Strictly sold to verified adult customers aged 21 and above.",
      "Zero counterfeit policy — only factory-sealed products with official QR codes.",
      "Clear nicotine strength disclosure on every e-liquid and disposable device.",
    ],
  },
];
