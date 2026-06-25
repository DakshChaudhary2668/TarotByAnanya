import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CONTACT_INFO } from "@/lib/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Booking Form Data ──
// Simplified: only name, whatsapp, service. Future-ready for Razorpay.
export interface BookingFormData {
  name: string;
  whatsapp: string;
  service: string;
}

// ── WhatsApp URL Generator ──
export function generateWhatsAppURL(data: BookingFormData): string {
  const phoneNumber = CONTACT_INFO.whatsapp.number;

  const message = `Hi Ananya 👋

Name: ${data.name}
WhatsApp: ${data.whatsapp}
Service: ${data.service}

I would like to book a consultation.
Please share the available slots and payment details.`;

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

// ── Quick WhatsApp URL (for floating button) ──
export function getQuickWhatsAppURL(): string {
  const phoneNumber = CONTACT_INFO.whatsapp.number;
  const message = "Hi Ananya 👋 I'd like to know more about your services.";
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth" });
  }
}

// ── Future: Razorpay Integration Hook ──
// When ready to add Razorpay, create a `processPayment(data: BookingFormData, amount: number)`
// function here that handles the payment flow before redirecting to WhatsApp.
// The BookingFormData interface is designed to be extended with payment fields.
