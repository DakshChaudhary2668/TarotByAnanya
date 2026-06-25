"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/lib/constants";

interface TestimonialCardProps {
  testimonial: Testimonial;
  index: number;
}

export default function TestimonialCard({
  testimonial,
  index,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "bg-white rounded-2xl p-7 md:p-9 gold-border-card",
        "shadow-soft hover:shadow-card transition-all duration-300",
        "flex flex-col h-full relative"
      )}
    >
      {/* Decorative quote mark */}
      <div className="absolute top-5 right-6 text-gold/10 font-serif text-6xl leading-none select-none pointer-events-none">
        &ldquo;
      </div>

      {/* Stars */}
      <div className="flex gap-1 mb-5">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <svg
            key={i}
            className="w-5 h-5 text-gold"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Quote */}
      <blockquote className="text-text-dark text-base md:text-lg leading-relaxed mb-7 flex-1 font-serif italic">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Divider */}
      <div className="w-12 h-px bg-gold/20 mb-5" />

      {/* Author */}
      <div className="flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-full bg-gradient-to-br from-lavender-muted to-gold-muted flex items-center justify-center ring-2 ring-gold/10">
          <span className="text-lavender-deep font-bold text-sm">
            {testimonial.initials}
          </span>
        </div>
        <div>
          <p className="font-semibold text-text-dark text-sm">
            {testimonial.name}
          </p>
          <p className="text-text-muted text-xs flex items-center gap-1.5">
            <span className="inline-block w-1 h-1 rounded-full bg-gold" />
            {testimonial.service}
            <span className="text-text-muted/50">·</span>
            {testimonial.location}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
