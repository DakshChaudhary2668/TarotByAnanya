"use client";

import React from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";

// Array of actual testimonial screenshot files from the public/images/ directory
const REVIEW_IMAGES = [
  "/images/review ss1.png",
  "/images/review ss2.png",
  "/images/review ss3.png",
  "/images/review ss4.png",
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-20 md:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(250,247,242,1) 0%, rgba(240,230,214,0.3) 50%, rgba(250,247,242,1) 100%)",
      }}
    >
      {/* Decorative orbs */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-lavender/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-0 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          subtitle="Client Love"
          titleWhite="Real Experiences,"
          titleGold="Real Transformations"
          description="Every session is guided with compassion, confidentiality and genuine intention."
        />

        {/* Trust indicator */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 border border-gold-border/50 shadow-soft">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm font-semibold text-text-dark ml-1">4.9/5</span>
            <span className="text-sm text-text-muted">from 500+ reviews</span>
          </div>
        </motion.div>

        {/* Masonry Grid for Screenshots */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {REVIEW_IMAGES.map((src, index) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="break-inside-avoid bg-white p-2 rounded-2xl shadow-card border border-gold-border/40 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative w-full rounded-xl overflow-hidden bg-cream border border-gold-border/20">
                <img
                  src={src}
                  alt={`Client Review ${index + 1}`}
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  onError={(e) => {
                    // Fallback placeholder during development if images aren't uploaded yet
                    e.currentTarget.src = `https://placehold.co/400x${600 + (index % 2) * 200}/FAF7F2/C9952E?text=Review+Screenshot+${index + 1}`;
                  }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
