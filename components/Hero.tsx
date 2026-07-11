"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin, Calendar, Route, Users, Bike } from "lucide-react";
import { tripMeta } from "@/data/itinerary";
import Image from "next/image";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative h-screen min-h-[650px] flex items-center justify-center overflow-hidden"
    >
      {/* Background image with parallax */}
      <motion.div className="absolute inset-0 z-0" style={{ y, scale }}>
        <Image
          src="/hero-bg.png"
          alt="Misty Western Ghats hills at dawn"
          fill
          className="object-cover"
          priority
          quality={85}
        />
        {/* Cinematic overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(26,40,25,0.6)] via-[rgba(43,61,42,0.25)] to-[rgba(26,40,25,0.75)]" />
        {/* Vignette */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse at center, transparent 50%, rgba(26,40,25,0.4) 100%)"
        }} />
      </motion.div>

      {/* Mist layers */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="mist-layer-1 absolute bottom-0 left-0 right-0 h-[40%] bg-gradient-to-t from-[rgba(237,231,218,0.5)] to-transparent" />
        <div className="mist-layer-2 absolute bottom-0 left-0 right-0 h-[25%] bg-gradient-to-t from-[rgba(237,231,218,0.35)] to-transparent" />
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-6 max-w-3xl mx-auto"
        style={{ opacity }}
      >
        {/* Route badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full glass-dark border border-white/10 text-sm font-medium text-white/90 shadow-lg"
        >
          <Route className="w-4 h-4 text-gold" />
          <span>{tripMeta.route}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold text-white mb-3 tracking-tight drop-shadow-lg"
        >
          {tripMeta.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-display text-xl sm:text-2xl md:text-3xl text-white/75 italic mb-10"
        >
          {tripMeta.subtitle}
        </motion.p>

        {/* Info chips row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {[
            { icon: Calendar, text: tripMeta.duration },
            { icon: MapPin, text: tripMeta.totalDistance },
            { icon: Bike, text: tripMeta.transport },
            { icon: Users, text: tripMeta.people },
          ].map((chip) => (
            <span
              key={chip.text}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-[13px] text-white/90 font-medium shadow-sm"
            >
              <chip.icon className="w-3.5 h-3.5 text-gold/80" />
              {chip.text}
            </span>
          ))}
          {/* Budget highlight chip */}
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-terracotta/80 to-terracotta-light/80 backdrop-blur-md border border-terracotta/30 text-[13px] text-white font-semibold shadow-lg shadow-terracotta/20">
            {tripMeta.budgetRange}
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-[11px] font-medium tracking-[0.2em] uppercase">
          Scroll to explore
        </span>
        <ChevronDown className="w-5 h-5 text-white/50 animate-soft-bounce" />
      </motion.div>
    </section>
  );
}
