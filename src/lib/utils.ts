import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { CONTACT_INFO } from "@/lib/constants";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Booking Form Data ──
export interface BookingFormData {
  name: string;
  whatsapp: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
}

// ── WhatsApp URL Generator ──
export function generateWhatsAppURL(data: BookingFormData): string {
  const phoneNumber = CONTACT_INFO.whatsapp.number;

  let message = `Hi Ananya 👋

I'd like to book a consultation.

Name: ${data.name}
Phone: ${data.whatsapp}
Selected Service: ${data.service}`;

  if (data.preferredDate) {
    message += `\nPreferred Date: ${data.preferredDate}`;
  }
  if (data.preferredTime) {
    message += `\nPreferred Time: ${data.preferredTime}`;
  }

  message += `\n\nPlease let me know the available slots.`;

  if (data.message) {
    message += `\n\nAdditional Message: ${data.message}`;
  }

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
