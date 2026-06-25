// ── Navigation Links ──
export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Me", href: "#why-choose" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
] as const;

// ── Services ──
export interface Service {
  name: string;
  description: string;
  duration: string;
  price: string;
  icon: string;
  popular?: boolean;
}

export const SERVICES: Service[] = [
  {
    name: "Love & Relationship Clarity Reading",
    description:
      "Gain deep insight into your love life, soulmate connections and relationship patterns. Uncover hidden dynamics, heal past wounds and find clarity on the path your heart is meant to walk.",
    duration: "45 min",
    price: "₹1499",
    icon: "heart",
    popular: true,
  },
  {
    name: "Career & Life Direction Reading",
    description:
      "Navigate career crossroads with confidence. Receive intuitive guidance on your professional path, upcoming opportunities and the aligned next steps for your growth and fulfillment.",
    duration: "45 min",
    price: "₹1499",
    icon: "briefcase",
  },
  {
    name: "Wealth & Financial Guidance Reading",
    description:
      "Identify and release money blocks, align with abundance and receive clarity on business decisions, investments and your financial trajectory.",
    duration: "60 min",
    price: "₹1999",
    icon: "coins",
  },
  {
    name: "Personalized Tarot Insight Session",
    description:
      "A comprehensive reading across all major life areas — love, career, finances, health and personal growth. Perfect when you need holistic guidance and a clear overall picture.",
    duration: "30 min",
    price: "₹999",
    icon: "sparkles",
  },
  {
    name: "Reiki Energy Healing Session",
    description:
      "Experience powerful distance reiki to release energetic blockages, restore balance and promote deep emotional and physical healing from wherever you are.",
    duration: "45 min",
    price: "Contact for Pricing",
    icon: "hand",
  },
  {
    name: "Aura & Energy Cleansing Session",
    description:
      "Purify your aura, realign your chakras and clear stagnant energy from your personal space. Feel lighter, protected and vibrant after this transformative session.",
    duration: "30 min",
    price: "Contact for Pricing",
    icon: "wind",
  },
];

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
    question: "Do you offer refunds?",
    answer:
      "Due to the personal nature of readings, refunds are not offered once a session has been completed. However, if you're unsatisfied, please reach out and I'll do my best to address your concerns. Your satisfaction matters deeply to me.",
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
    title: "Certified & Experienced",
    description:
      "5+ years as a certified tarot reader and reiki master with thousands of successful sessions.",
    icon: "award",
  },
  {
    title: "Confidential & Safe",
    description:
      "100% private, judgment-free space. Your secrets and stories are always sacred with me.",
    icon: "shield",
  },
  {
    title: "Global Clients",
    description:
      "Serving seekers across 30+ countries with remote readings that are just as powerful.",
    icon: "globe",
  },
  {
    title: "Compassionate Approach",
    description:
      "Intuitive, honest and rooted in compassion. I guide with love, never fear.",
    icon: "heart-handshake",
  },
  {
    title: "Energy + Tarot Combined",
    description:
      "A unique blend of ancient tarot wisdom with reiki healing for holistic guidance.",
    icon: "sparkles",
  },
  {
    title: "Easy WhatsApp Booking",
    description:
      "Book in seconds via WhatsApp. No complex forms, no waiting. Simple and personal.",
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
