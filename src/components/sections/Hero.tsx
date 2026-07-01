"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import StatCard from "@/components/ui/StatCard";
import { HERO_STATS } from "@/lib/constants";

function FloatingSparkle({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.div
      className={className}
      animate={{
        opacity: [0.2, 0.6, 0.2],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg className="w-3 h-3 text-gold/60" fill="currentColor" viewBox="0 0 8 8">
        <path d="M4 0L5 3L8 4L5 5L4 8L3 5L0 4L3 3L4 0Z" />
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
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-hero pt-24 pb-16 md:pt-32 md:pb-24"
    >
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Radial gradient orbs */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-lavender/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-gold/8 rounded-full blur-3xl" />
        
        {/* Crescent moon (kept exactly as is) */}
        <motion.div
          className="absolute top-24 right-8 md:top-28 md:right-16 lg:right-24 text-gold/20"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg className="w-16 h-16 md:w-24 md:h-24" fill="currentColor" viewBox="0 0 24 24">
            <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
          </svg>
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* LEFT: Premium Portrait Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative flex justify-center items-center mx-auto w-full max-w-[430px] lg:max-w-none lg:justify-end order-1 lg:order-none"
          >
            {/* Soft Warm Glow Behind Portrait */}
            <div className="absolute inset-0 bg-gold/15 blur-[60px] rounded-full scale-90 pointer-events-none" />

            <div className="relative w-[280px] h-[280px] sm:w-[340px] sm:h-[340px] lg:w-[430px] lg:h-[430px]">
              
              {/* 3 Subtle Sparkles */}
              <FloatingSparkle className="absolute -top-4 -left-2 md:-top-6 md:-left-4 z-20" delay={0} />
              <FloatingSparkle className="absolute -top-2 -right-4 md:top-2 md:-right-6 z-20" delay={1.5} />
              <FloatingSparkle className="absolute -bottom-6 left-10 md:-bottom-8 md:left-14 z-20" delay={0.8} />

              {/* Portrait Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-[5px] border-gold shadow-[0_20px_50px_rgba(201,149,46,0.2)] bg-ivory">
                <Image
                  src="/images/Ananya.JPG"
                  alt="Ananya - Certified Tarot Reader & Reiki Master"
                  fill
                  priority={true}
                  className="object-cover"
                  sizes="(max-width: 768px) 280px, (max-width: 1024px) 340px, 430px"
                />
              </div>

              {/* Floating Card 1: Bottom Left */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-4 md:-bottom-10 md:-left-12 bg-white/80 backdrop-blur-md border border-gold-border/50 rounded-2xl p-3 md:p-4 shadow-card z-30 min-w-[180px] md:min-w-[200px]"
              >
                <div className="flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-[13px] md:text-sm font-serif font-bold text-text-dark leading-tight">
                      Certified Master
                    </h4>
                    <p className="text-[11px] md:text-xs text-text-muted mt-0.5 font-medium">
                      Tarot &amp; Reiki
                    </p>
                    <p className="text-[10px] md:text-[11px] text-gold font-semibold mt-1.5 uppercase tracking-wide">
                      5+ Years Experience
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 2: Top Right */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 8.2, delay: 1, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-8 -right-6 md:top-12 md:-right-14 bg-white/85 backdrop-blur-md border border-gold-border/50 rounded-2xl p-3 md:p-4 shadow-card z-30"
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <div className="flex gap-0.5 text-gold mb-1.5">
                    {[1,2,3,4,5].map(i => (
                      <svg key={i} className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-[13px] md:text-sm font-bold text-text-dark">4.9 Rating</p>
                  <p className="text-[11px] md:text-xs text-text-muted mt-0.5">500+ Positive Reviews</p>
                  <p className="text-[10px] md:text-[11px] text-text-muted/80 mt-1 italic">
                    Trusted Across India
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* RIGHT: Existing Hero Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left pt-8 lg:pt-0 order-2 lg:order-none"
          >
            {/* Badge */}
            <motion.div variants={itemVariants} className="mb-6 lg:mb-8">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/70 backdrop-blur-sm border border-gold-border text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.15em] uppercase text-text-body">
                <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                Your Guide Towards Healing
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-[34px] leading-tight sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold mb-5 lg:mb-6"
            >
              <span className="text-text-dark">Find Clarity,</span>
              <br />
              <em className="text-gold italic font-serif">Guidance &amp; Healing</em>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-text-body max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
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
              className="flex flex-wrap justify-center lg:justify-start gap-x-4 sm:gap-x-5 gap-y-2 mb-10 text-xs sm:text-sm font-medium text-text-muted"
            >
              {[
                "Confidential Sessions",
                "Personalized Guidance",
                "Online Consultation",
                "Safe Space",
                "Judgment-Free Support",
                "Distance Sessions",
              ].map((text) => (
                <span key={text} className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  {text}
                </span>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-14 lg:mb-16"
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
              className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 max-w-lg lg:max-w-none mx-auto lg:mx-0"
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
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg className="w-6 h-6 text-text-muted/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
