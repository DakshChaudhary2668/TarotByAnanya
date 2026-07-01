// ── Navigation Links ──
export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Me", href: "#why-choose" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

// ── Service Tier (duration/label + price) ──
export interface ServiceTier {
  label: string;
  price: string;
}

// ── Individual Service within a category ──
export interface ServiceItem {
  name: string;
  description?: string;
  tiers: ServiceTier[];
  popular?: boolean;
}

// ── Service Category ──
export interface ServiceCategory {
  categoryName: string;
  categoryIcon: string;
  description?: string;
  badge?: string; // e.g. "Urgent Reading +₹80"
  services: ServiceItem[];
}

// ── All Service Categories ──
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    categoryName: "Tarot & Oracle Readings",
    categoryIcon: "sparkles",
    description:
      "Receive intuitive guidance through tarot and oracle cards. Every reading is private, personal and tailored to your questions.",
    badge: "Urgent Reading +₹80",
    services: [
      {
        name: "Single Question Reading",
        tiers: [{ label: "1 Question", price: "₹111" }],
        popular: true,
      },
      {
        name: "Two Questions",
        tiers: [{ label: "2 Questions", price: "₹199" }],
      },
      {
        name: "Three Questions",
        tiers: [{ label: "3 Questions", price: "₹299" }],
      },
      {
        name: "Five Questions",
        tiers: [{ label: "5 Questions", price: "₹555" }],
      },
      {
        name: "Voice Consultation",
        description:
          "A live voice consultation for deeper clarity and real-time guidance on your questions.",
        tiers: [
          { label: "15 Minutes", price: "₹399" },
          { label: "30 Minutes", price: "₹599" },
          { label: "60 Minutes", price: "₹1999" },
        ],
      },
    ],
  },
  {
    categoryName: "Love & Relationship",
    categoryIcon: "heart",
    description:
      "Navigate matters of the heart with compassion and clarity. Understand hidden feelings, emotional energies and the path ahead.",
    services: [
      {
        name: "Detailed Love Reading",
        description:
          "A detailed relationship reading covering the present situation, emotional energies, hidden feelings, possible future direction and practical guidance for moving forward.",
        tiers: [{ label: "30 Min Call Session", price: "₹666" }],
        popular: true,
      },
    ],
  },
  {
    categoryName: "Birth Chart (Kundli Analysis)",
    categoryIcon: "chart",
    description:
      "Deep analysis of your birth chart to understand your life path, personality, strengths and challenges across key life areas.",
    services: [
      {
        name: "Career / Job / Business",
        description:
          "Comprehensive career analysis using your birth chart to identify strengths, optimal career paths and timing for key professional decisions.",
        tiers: [{ label: "Full Analysis", price: "₹1200" }],
      },
      {
        name: "Health / Anxiety / Stress",
        description:
          "Understand the planetary influences on your physical and mental well-being, with guidance on managing stress and improving vitality.",
        tiers: [{ label: "Full Analysis", price: "₹1200" }],
      },
      {
        name: "Marriage Compatibility",
        description:
          "A thorough compatibility analysis between two birth charts covering emotional harmony, long-term potential and areas of growth.",
        tiers: [{ label: "Full Analysis", price: "₹1500" }],
        popular: true,
      },
      {
        name: "Complete Kundli Analysis",
        description:
          "A comprehensive reading of your entire birth chart covering career, relationships, finances, health, spiritual growth and life purpose.",
        tiers: [{ label: "Full Analysis", price: "₹2000" }],
      },
    ],
  },
  {
    categoryName: "Reiki Healing",
    categoryIcon: "hand",
    description:
      "Distance Reiki Healing sessions are conducted remotely. Depending on the consultation, a recent photograph or video consultation may be requested.",
    services: [
      {
        name: "Distance Reiki Healing",
        description:
          "Powerful distance reiki to release energetic blockages, restore balance and promote deep emotional and physical healing from wherever you are.",
        tiers: [
          { label: "1 Day", price: "₹444" },
          { label: "3 Days", price: "₹1200" },
          { label: "5 Days", price: "₹1900" },
          { label: "7 Days", price: "₹2700" },
          { label: "11 Days", price: "₹3700" },
        ],
        popular: true,
      },
    ],
  },
  {
    categoryName: "Specialized Spiritual Services",
    categoryIcon: "ritual",
    description:
      "Focused intention-based spiritual work for specific life situations. Each service is performed with sacred rituals and personalized energy work.",
    services: [
      {
        name: "Love Binding",
        tiers: [
          { label: "1 Day", price: "₹450" },
          { label: "3 Days", price: "₹1000" },
          { label: "5 Days", price: "₹1600" },
          { label: "7 Days", price: "₹2500" },
          { label: "11 Days", price: "₹3300" },
          { label: "21 Days", price: "₹8800" },
        ],
      },
      {
        name: "Third Person Removal",
        tiers: [
          { label: "1 Day", price: "₹444" },
          { label: "3 Days", price: "₹1000" },
          { label: "5 Days", price: "₹1900" },
          { label: "7 Days", price: "₹2600" },
        ],
      },
      {
        name: "Career Related",
        description:
          "Job Attraction, Money Attraction and Business Growth rituals to align your energy with professional abundance.",
        tiers: [
          { label: "1 Day", price: "₹666" },
          { label: "3 Days", price: "₹1111" },
          { label: "5 Days", price: "₹1666" },
          { label: "7 Days", price: "₹1999" },
          { label: "21 Days", price: "₹7999" },
        ],
      },
      {
        name: "Other Intention Services",
        description:
          "Communication, Obsession, Relationship and other intention-based spiritual work.",
        tiers: [
          { label: "1 Day", price: "₹555" },
          { label: "3 Days", price: "₹999" },
          { label: "5 Days", price: "₹1666" },
          { label: "7 Days", price: "₹2222" },
          { label: "11 Days", price: "₹3333" },
          { label: "21 Days", price: "₹7777" },
        ],
      },
      {
        name: "Any Intention Ritual",
        description:
          "A fully customized ritual tailored to your specific intention and spiritual needs.",
        tiers: [
          { label: "1 Day", price: "₹777" },
          { label: "3 Days", price: "₹1666" },
          { label: "5 Days", price: "₹2999" },
          { label: "11 Days", price: "₹3999" },
          { label: "21 Days", price: "₹7999" },
        ],
      },
    ],
  },
];

// ── Flat list of all service names (for booking dropdown) ──
export const ALL_SERVICE_NAMES: string[] = SERVICE_CATEGORIES.flatMap(
  (cat) => cat.services.map((s) => s.name)
);

// ── FAQ Items ──
export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How does an online tarot reading work?",
    answer:
      "Online tarot readings are conducted via WhatsApp or video call. You share your questions or areas of focus, and I channel guidance through the cards. The energy connection is just as powerful remotely — distance doesn't diminish the accuracy or depth of a reading.",
  },
  {
    question: "Are my sessions confidential?",
    answer:
      "Absolutely. Every session is 100% private and confidential. I treat each reading as a sacred conversation. Nothing you share will ever be disclosed to anyone. Your trust and privacy are my highest priority.",
  },
  {
    question: "How accurate are the readings?",
    answer:
      "Tarot readings reflect the energies and patterns around you at the time of the reading. While they offer deep insight and guidance, they are not deterministic predictions. My clients often find the readings remarkably accurate and deeply resonant with their situations.",
  },
  {
    question: "What if I don't know what to ask?",
    answer:
      "That's completely okay! Many clients come without specific questions. I can do a general reading that covers all major life areas — love, career, finances, health, and spiritual growth. The cards always reveal what you need to hear most.",
  },
  {
    question: "How does Birth Chart (Kundli) Analysis work?",
    answer:
      "Birth chart analysis uses your exact date, time and place of birth to map the planetary positions at the moment you were born. This reveals deep insights into your personality, life path, career potential, relationship patterns and health tendencies. I need your accurate birth details to conduct this analysis.",
  },
  {
    question: "How does Distance Reiki Healing work?",
    answer:
      "Distance Reiki is just as powerful as in-person healing. Energy transcends physical boundaries. During a session, I channel healing energy to you remotely. You may be asked to share a recent photograph or join a brief video call depending on the consultation. Many clients report feeling warmth, tingling, or deep relaxation during the session.",
  },
  {
    question: "How are payments handled?",
    answer:
      "After your booking is confirmed, Ananya will personally share the payment details with you via WhatsApp. Payment is completed before the session begins. This ensures a smooth, personal and secure process.",
  },
  {
    question: "Can I book for someone else?",
    answer:
      "Yes, you can gift a reading to someone you care about! Simply book a session and mention it's for another person. I'll need some basic details about them to channel the reading accurately. It makes a beautiful, meaningful gift.",
  },
];

// ── Testimonials ──
export interface Testimonial {
  name: string;
  initials: string;
  service: string;
  rating: number;
  quote: string;
  location: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Priya M.",
    initials: "PM",
    service: "Love & Relationship",
    rating: 5,
    quote:
      "Ananya's reading was like speaking to someone who truly understood my soul. She picked up on things I hadn't told anyone. The clarity I got about my relationship was life-changing.",
    location: "Mumbai, India",
  },
  {
    name: "Sarah K.",
    initials: "SK",
    service: "Career Guidance",
    rating: 5,
    quote:
      "I was at a crossroads in my career and Ananya's guidance helped me see the path I was meant to take. Three months later, I landed my dream role. Forever grateful.",
    location: "London, UK",
  },
  {
    name: "Meera R.",
    initials: "MR",
    service: "Reiki Healing",
    rating: 5,
    quote:
      "The distance reiki session was incredible. I could actually feel the energy shifting. I slept peacefully for the first time in weeks. Ananya has a truly special gift.",
    location: "Dubai, UAE",
  },
  {
    name: "Aisha T.",
    initials: "AT",
    service: "Tarot Insight",
    rating: 5,
    quote:
      "What I love about Ananya is her honesty. She doesn't sugarcoat, but delivers the truth with so much compassion. Every reading has been accurate and deeply helpful.",
    location: "Toronto, Canada",
  },
  {
    name: "Kavya S.",
    initials: "KS",
    service: "Financial Guidance",
    rating: 5,
    quote:
      "Ananya helped me understand the energy blocks around my business. After following her guidance, my revenue grew significantly. She's not just a reader — she's a healer.",
    location: "Bangalore, India",
  },
  {
    name: "Riya D.",
    initials: "RD",
    service: "Energy Cleansing",
    rating: 5,
    quote:
      "After the energy cleansing, my home felt completely different — lighter, calmer, more peaceful. Ananya explained everything so beautifully. Highly recommend her.",
    location: "Delhi, India",
  },
];

// ── Stats ──
export const HERO_STATS = [
  { value: "5+", label: "YEARS EXPERIENCE" },
  { value: "2K+", label: "LIVES GUIDED" },
  { value: "4.9★", label: "CLIENT RATING" },
] as const;

export const ABOUT_STATS = [
  { value: "5+", label: "YEARS" },
  { value: "2,000+", label: "CLIENTS" },
  { value: "30+", label: "COUNTRIES" },
] as const;

export const INSTAGRAM_STATS = [
  { value: "5+", label: "YEARS EXPERIENCE", icon: "calendar" },
  { value: "2,000+", label: "CLIENTS GUIDED", icon: "users" },
  { value: "500+", label: "POSITIVE REVIEWS", icon: "star" },
  { value: "30+", label: "COUNTRIES REACHED", icon: "globe" },
] as const;

// ── Why Choose Features ──
export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const WHY_CHOOSE_FEATURES: Feature[] = [
  {
    title: "Confidential Sessions",
    description:
      "100% private, judgment-free space. Your secrets and stories are always sacred with me.",
    icon: "shield",
  },
  {
    title: "Personalized Guidance",
    description:
      "Every session is tailored to your unique questions, energy and life situation. No generic readings.",
    icon: "sparkles",
  },
  {
    title: "Online Consultation",
    description:
      "Serving seekers across 30+ countries with remote readings that are just as powerful as in-person.",
    icon: "globe",
  },
  {
    title: "Safe Space",
    description:
      "A warm, supportive environment where you can share freely without fear of judgment.",
    icon: "heart-handshake",
  },
  {
    title: "Judgment-Free Support",
    description:
      "Intuitive, honest and rooted in compassion. I guide with love, never fear.",
    icon: "award",
  },
  {
    title: "Distance Sessions Available",
    description:
      "Reiki healing, tarot readings and spiritual services — all available remotely via WhatsApp.",
    icon: "message-circle",
  },
];

// ── Contact Info ──
export const CONTACT_INFO = {
  instagram: {
    handle: "@tarot.ananya",
    url: "https://www.instagram.com/tarot.ananya/",
  },
  whatsapp: {
    display: "+91 74391 08950",
    number: "917439108950",
    url: "https://wa.me/917439108950",
  },
  email: {
    address: "tarotananya.work@gmail.com",
    url: "mailto:tarotananya.work@gmail.com",
  },
} as const;

// ── Social Links ──
export const SOCIAL_LINKS = [
  {
    label: "Instagram",
    url: "https://www.instagram.com/tarot.ananya/",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    url: "https://wa.me/917439108950",
    icon: "whatsapp",
  },
] as const;
