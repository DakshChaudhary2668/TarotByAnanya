"use client";

import React from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import StatCard from "@/components/ui/StatCard";
import { HERO_STATS } from "@/lib/constants";

function FloatingSparkle({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.div
      className={className}
      animate={{
        opacity: [0.3, 0.8, 0.3],
        scale: [0.8, 1.2, 0.8],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg className="w-2 h-2 text-gold/40" fill="currentColor" viewBox="0 0 8 8">
        <circle cx="4" cy="4" r="3" />
      </svg>
    </motion.div>
  );
}

export default function Hero() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-hero pt-20"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial gradient orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-lavender/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gold/8 rounded-full blur-3xl" />
        <div className="absolute top-40 right-20 w-48 h-48 bg-lavender/5 rounded-full blur-2xl" />

        {/* Floating sparkles */}
        <FloatingSparkle className="absolute top-[15%] left-[10%]" delay={0} />
        <FloatingSparkle className="absolute top-[25%] right-[15%]" delay={0.5} />
        <FloatingSparkle className="absolute top-[45%] left-[25%]" delay={1} />
        <FloatingSparkle className="absolute top-[35%] right-[30%]" delay={1.5} />
        <FloatingSparkle className="absolute bottom-[30%] left-[15%]" delay={2} />
        <FloatingSparkle className="absolute bottom-[25%] right-[20%]" delay={0.8} />
        <FloatingSparkle className="absolute top-[60%] left-[45%]" delay={1.2} />
        <FloatingSparkle className="absolute top-[20%] left-[50%]" delay={2.5} />
      </div>

      {/* Crescent moon */}
      <motion.div
        className="absolute top-24 right-8 md:top-28 md:right-16 lg:right-24 text-gold/20"
        animate={{ rotate: [0, 5, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-16 h-16 md:w-24 md:h-24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
        </svg>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 backdrop-blur-sm border border-gold-border text-xs md:text-sm font-semibold tracking-[0.15em] uppercase text-text-body">
            <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Certified Tarot Reader · Reiki Practitioner
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={itemVariants}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6"
        >
          <span className="text-text-dark">Find Clarity,</span>
          <br />
          <em className="text-gold italic font-serif">Guidance &amp; Healing</em>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-text-body max-w-2xl mx-auto leading-relaxed mb-8"
        >
          Personalized Tarot Readings and Spiritual Guidance by{" "}
          <span className="font-semibold text-text-dark underline decoration-gold/30 underline-offset-4">
            Ananya
          </span>{" "}
          — unlock your path with intuitive wisdom and energy healing.
        </motion.p>

        {/* Trust Micro-copy */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10 text-sm font-medium text-text-muted"
        >
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            Confidential Sessions
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            Judgment-Free Guidance
          </span>
          <span className="flex items-center gap-1.5 hidden sm:flex">
            <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            Online Consultations Available
          </span>
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Button variant="primary" size="lg" href="#booking" showArrow>
            Book a Reading
          </Button>
          <Button variant="outline" size="lg" href="#services">
            Explore Services
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-3 md:gap-6 max-w-lg md:max-w-xl mx-auto"
        >
          {HERO_STATS.map((stat, index) => (
            <StatCard
              key={stat.label}
              value={stat.value}
              label={stat.label}
              index={index}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
