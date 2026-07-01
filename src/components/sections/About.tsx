"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import StatCard from "@/components/ui/StatCard";
import { ABOUT_STATS } from "@/lib/constants";

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Gold corner brackets */}
              <div className="absolute -top-3 -left-3 w-16 h-16 border-t-2 border-l-2 border-gold/40 rounded-tl-lg z-10" />
              <div className="absolute -top-3 -right-3 w-16 h-16 border-t-2 border-r-2 border-gold/40 rounded-tr-lg z-10" />
              <div className="absolute -bottom-3 -left-3 w-16 h-16 border-b-2 border-l-2 border-gold/40 rounded-bl-lg z-10" />
              <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-2 border-r-2 border-gold/40 rounded-br-lg z-10" />

              {/* Profile Image */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-cream border-2 border-gold-border/30 shadow-card">
                <Image
                  src="/images/Ananya.JPG"
                  alt="Ananya - Tarot Reader and Reiki Practitioner"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, 400px"
                  priority
                  onError={(e) => {
                    // Fallback to placeholder if the image isn't saved yet
                    e.currentTarget.src = "https://placehold.co/600x800/FAF7F2/C9952E?text=Add+ananya.jpg+to+public/images/";
                  }}
                />
              </div>

              {/* Badge overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm border border-gold-border rounded-xl px-5 py-3 shadow-card z-20"
              >
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <p className="text-xs text-text-muted">Certified</p>
                    <p className="text-sm font-serif font-semibold text-text-dark italic">
                      Tarot &amp; Reiki Master
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              subtitle="About Ananya"
              titleWhite="A guide between"
              titleGold="you and the universe"
              align="left"
            />

            <div className="space-y-5 text-text-body leading-relaxed mb-8 -mt-4">
              <p>
                Hi, I&apos;m Ananya — a Tarot Reader, Reiki Practitioner and Birth Chart Analyst dedicated to helping you gain clarity, confidence and emotional healing at every stage of life.
              </p>
              <p>
                I specialize in Love &amp; Relationships, Career Guidance, Spiritual Guidance, Reiki Healing, Birth Chart (Kundli) Analysis and Energy Healing. My approach is rooted in compassion and empowerment — I offer a safe, judgment-free space where we explore your path together.
              </p>
              <p>
                Every session is entirely confidential and personalized to your unique journey. My goal is never to tell you your future, but to empower you with the clarity needed to create it. Whether you&apos;re seeking answers through the cards, healing through energy work, or insight through your birth chart — I am here to guide you.
              </p>
            </div>

            {/* Mission card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-white rounded-xl p-5 md:p-6 border border-gold-border shadow-soft mb-8"
            >
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-muted flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-gold" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-gold text-lg mb-1">
                    My Mission
                  </h3>
                  <p className="text-text-body text-sm leading-relaxed">
                    To hold a safe and supportive environment where you can find honest, compassionate guidance. I am here to help you unlock the clarity you need to move forward with confidence and emotional healing.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 md:gap-4">
              {ABOUT_STATS.map((stat, index) => (
                <StatCard
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
