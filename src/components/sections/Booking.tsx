"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { ALL_SERVICE_NAMES } from "@/lib/constants";
import { generateWhatsAppURL, type BookingFormData } from "@/lib/utils";

export default function Booking() {
  const [formData, setFormData] = useState<BookingFormData>({
    name: "",
    whatsapp: "",
    service: "",
    preferredDate: "",
    preferredTime: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<BookingFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (): boolean => {
    const newErrors: Partial<BookingFormData> = {};

    if (!formData.name.trim()) newErrors.name = "Please enter your name";
    if (!formData.whatsapp.trim()) {
      newErrors.whatsapp = "Please enter your WhatsApp number";
    } else if (!/^\+?\d{10,15}$/.test(formData.whatsapp.replace(/\s/g, ""))) {
      newErrors.whatsapp = "Please enter a valid phone number";
    }
    if (!formData.service) newErrors.service = "Please select a service";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Lazy load supabase to avoid client side issues if env vars are missing during build
      const { getSupabase } = await import("@/lib/supabase");
      const supabase = getSupabase();

      if (!supabase) {
        console.error("Supabase client could not be initialized. Cannot save booking.");
        // Still redirect to WhatsApp even if Supabase fails
        const url = generateWhatsAppURL(formData);
        window.open(url, "_blank");
        setIsSubmitting(false);
        return;
      }

      // Only save name, phone, service to Supabase (not date/time/message)
      const payload = {
        name: formData.name,
        phone: formData.whatsapp,
        service: formData.service,
      };

      const { error } = await supabase
        .from("bookings")
        .insert([payload]);

      if (error) {
        console.error("Supabase insert error:", error);
        // Still redirect to WhatsApp even if DB save fails
      }

      // Redirect to WhatsApp regardless
      const url = generateWhatsAppURL(formData);
      window.open(url, "_blank");

    } catch (err) {
      console.error("Unexpected error during submission:", err);
      // Still redirect to WhatsApp on unexpected errors
      const url = generateWhatsAppURL(formData);
      window.open(url, "_blank");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof BookingFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
    }
  };

  const inputStyles =
    "w-full px-4 py-4 rounded-xl border border-gold-border bg-ivory/50 text-text-dark placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-gold/30 focus:border-gold focus:bg-white transition-all duration-300 text-sm font-medium";

  const labelStyles = "block text-sm font-semibold text-text-dark mb-2 tracking-wide";

  const errorStyles = "text-red-500/80 text-xs mt-1.5 font-medium";

  return (
    <section
      id="booking"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(201,149,46,0.03) 0%, rgba(250,247,242,1) 25%, rgba(167,139,250,0.04) 75%, rgba(250,247,242,1) 100%)",
      }}
    >
      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-lavender/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          subtitle="Book Your Session"
          titleWhite="Begin your"
          titleGold="healing journey"
          description="Select your service and connect with Ananya directly on WhatsApp to schedule your session."
        />

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {[
            { icon: "🔒", text: "Private & Secure" },
            { icon: "⚡", text: "Instant Booking" },
            { icon: "💬", text: "WhatsApp Based" },
          ].map((badge) => (
            <span
              key={badge.text}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-gold-border/60 text-xs font-medium text-text-body"
            >
              <span>{badge.icon}</span>
              {badge.text}
            </span>
          ))}
        </motion.div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-7 md:p-10 border border-gold-border/60 shadow-card"
          noValidate
        >
          {/* Full Name */}
          <div className="mb-5">
            <label htmlFor="booking-name" className={labelStyles}>
              Full Name
            </label>
            <input
              id="booking-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              className={inputStyles}
              autoComplete="name"
              required
            />
            {errors.name && <p className={errorStyles}>{errors.name}</p>}
          </div>

          {/* WhatsApp Number */}
          <div className="mb-5">
            <label htmlFor="booking-whatsapp" className={labelStyles}>
              WhatsApp Number
            </label>
            <input
              id="booking-whatsapp"
              type="tel"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className={inputStyles}
              autoComplete="tel"
              required
            />
            {errors.whatsapp && (
              <p className={errorStyles}>{errors.whatsapp}</p>
            )}
          </div>

          {/* Service */}
          <div className="mb-5">
            <label htmlFor="booking-service" className={labelStyles}>
              Select Service
            </label>
            <select
              id="booking-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={`${inputStyles} appearance-none cursor-pointer`}
              required
            >
              <option value="">Choose your session type</option>
              {ALL_SERVICE_NAMES.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            {errors.service && <p className={errorStyles}>{errors.service}</p>}
          </div>

          {/* Preferred Date & Time — side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label htmlFor="booking-date" className={labelStyles}>
                Preferred Date <span className="text-text-muted font-normal">(Optional)</span>
              </label>
              <input
                id="booking-date"
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                className={inputStyles}
              />
            </div>
            <div>
              <label htmlFor="booking-time" className={labelStyles}>
                Preferred Time <span className="text-text-muted font-normal">(Optional)</span>
              </label>
              <input
                id="booking-time"
                type="time"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                className={inputStyles}
              />
            </div>
          </div>

          {/* Message */}
          <div className="mb-8">
            <label htmlFor="booking-message" className={labelStyles}>
              Message <span className="text-text-muted font-normal">(Optional)</span>
            </label>
            <textarea
              id="booking-message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Any specific questions or details you'd like to share..."
              className={`${inputStyles} resize-none`}
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-3 py-4.5 px-8 rounded-full bg-gold text-white font-semibold text-base hover:bg-gold-dark shadow-gold hover:shadow-lg transition-all duration-300 active:scale-[0.98] cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Connecting...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Book via WhatsApp
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </button>

          {/* Form Level Error */}
          {submitError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm text-center font-medium"
            >
              {submitError}
            </motion.div>
          )}

          {/* Disclaimer & Trust Signals */}
          <div className="mt-6 text-center">
            <div className="flex flex-wrap justify-center items-center gap-3 text-xs font-medium text-text-muted mb-3">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                Personalized Readings
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                Safe & Supportive
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                Distance Sessions
              </span>
            </div>
            <p className="text-text-muted/80 text-[11px] leading-relaxed max-w-sm mx-auto">
              You&apos;ll be redirected to WhatsApp to confirm your session.
              <br />
              Ananya will share available time slots and payment details.
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
