"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { ServiceItem } from "@/lib/constants";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        "relative bg-white rounded-2xl p-6 md:p-7 gold-border-card",
        "shadow-soft hover:shadow-card transition-shadow duration-300",
        "flex flex-col h-full"
      )}
    >
      {service.popular && (
        <span className="absolute -top-3 left-6 bg-gold text-white text-[10px] font-semibold px-3.5 py-1 rounded-full tracking-wider uppercase">
          Popular
        </span>
      )}

      {/* Service Name */}
      <h3 className="font-serif text-lg md:text-xl font-semibold text-text-dark mb-2">
        {service.name}
      </h3>

      {/* Description (if exists) */}
      {service.description && (
        <p className="text-text-body text-sm leading-relaxed mb-4 flex-1">
          {service.description}
        </p>
      )}

      {/* Price Tiers */}
      <div className={cn(
        "rounded-xl border border-gold-border/50 bg-ivory/40 overflow-hidden",
        !service.description && "mt-auto"
      )}>
        {service.tiers.map((tier, i) => (
          <div
            key={tier.label}
            className={cn(
              "flex items-center justify-between px-4 py-3 text-sm",
              i !== service.tiers.length - 1 && "border-b border-gold-border/30"
            )}
          >
            <span className="text-text-body font-medium">{tier.label}</span>
            <span className="text-gold font-bold font-serif">{tier.price}</span>
          </div>
        ))}
      </div>

      {/* Book Now CTA */}
      <a
        href="#booking"
        className="w-full inline-flex items-center justify-center gap-2 py-3 mt-5 rounded-full border-2 border-gold text-gold font-medium text-sm hover:bg-gold hover:text-white transition-all duration-300"
      >
        Book Now
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      </a>
    </motion.div>
  );
}
