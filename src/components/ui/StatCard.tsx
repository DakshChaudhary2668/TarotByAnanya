"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  index: number;
  dark?: boolean;
}

export default function StatCard({ value, label, index, dark = false }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "text-center px-6 py-5 rounded-xl border transition-all duration-300",
        dark
          ? "border-white/10 bg-white/5 hover:border-gold/30"
          : "border-gold-border bg-white/80 hover:shadow-soft"
      )}
    >
      <p
        className={cn(
          "font-serif text-2xl md:text-3xl font-bold mb-1",
          dark ? "text-gold-light" : "text-gold"
        )}
      >
        {value}
      </p>
      <p
        className={cn(
          "text-xs font-semibold tracking-[0.15em] uppercase",
          dark ? "text-white/60" : "text-text-muted"
        )}
      >
        {label}
      </p>
    </motion.div>
  );
}
