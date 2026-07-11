"use client";

import { motion } from "framer-motion";
import { MapPin, UtensilsCrossed, Truck, Clock } from "lucide-react";
import type { DayPlan } from "@/data/itinerary";
import StopCard from "./StopCard";

interface DayTimelineProps {
  day: DayPlan;
}

export default function DayTimeline({ day }: DayTimelineProps) {
  return (
    <section id={day.id} className="py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 mb-8"
      >
        {/* Day header card */}
        <div className="flex items-start gap-4 sm:gap-5">
          {/* Day number block */}
          <div className="flex-shrink-0 w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-2xl bg-gradient-to-br from-forest to-forest-deep flex items-center justify-center shadow-xl shadow-forest/25 relative overflow-hidden">
            {/* Subtle pattern */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: "radial-gradient(circle at 30% 30%, white 1px, transparent 1px)",
              backgroundSize: "8px 8px"
            }} />
            <div className="text-center relative z-10">
              <p className="text-[10px] text-white/50 font-semibold uppercase tracking-[0.15em] leading-none">
                {day.label.split(" ")[0]}
              </p>
              <p className="text-2xl sm:text-3xl font-display font-bold text-white leading-none mt-0.5">
                {day.label.split(" ")[1]}
              </p>
            </div>
          </div>

          {/* Day info */}
          <div className="min-w-0 pt-0.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest leading-tight">
              {day.title}
            </h2>
            {day.subtitle && (
              <p className="text-sm sm:text-base text-forest/45 font-medium mt-1 flex items-center gap-2">
                <span>{day.emoji}</span>
                {day.subtitle}
              </p>
            )}
            <div className="flex items-center gap-2.5 mt-2.5 flex-wrap">
              {day.totalDistance && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-moss/8 border border-moss/12 text-moss text-xs font-semibold">
                  <MapPin className="w-3 h-3" />
                  {day.totalDistance}
                </span>
              )}
              {day.stops.filter((s) => s.jeepRequired).length > 0 && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-terracotta/8 border border-terracotta/12 text-terracotta text-xs font-semibold">
                  <Truck className="w-3 h-3" />
                  Jeep required
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-forest/5 border border-forest/8 text-forest/60 text-xs font-semibold">
                <Clock className="w-3 h-3" />
                {day.stops.length} stops
              </span>
            </div>
          </div>
        </div>

        {/* Meals card */}
        {day.meals && day.meals.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-5 p-4 sm:p-5 rounded-xl bg-gradient-to-br from-cream to-cream/60 border border-gold/15 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-gold/10 flex items-center justify-center">
                <UtensilsCrossed className="w-3.5 h-3.5 text-gold" />
              </div>
              <span className="text-xs font-bold text-gold uppercase tracking-[0.12em]">Meals Plan</span>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {day.meals.map((meal, i) => (
                <p key={i} className="text-sm text-forest/70">
                  <span className="font-semibold text-forest">{meal.label}</span>
                  {meal.time && (
                    <span className="text-forest/40"> · {meal.time}</span>
                  )}
                  {meal.options && (
                    <span className="text-forest/45 block sm:inline sm:ml-1">
                      — {meal.options.join(", ")}
                    </span>
                  )}
                </p>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative">
        <div className="timeline-line" />
        {day.stops.map((stop, index) => (
          <StopCard key={stop.id} stop={stop} index={index} />
        ))}
      </div>
    </section>
  );
}
