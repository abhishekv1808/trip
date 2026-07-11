"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Wallet, Bike, Sun } from "lucide-react";
import { tripMeta } from "@/data/itinerary";

const stats = [
  {
    icon: Clock,
    label: "Duration",
    value: tripMeta.duration,
    color: "text-terracotta",
    bg: "bg-terracotta/8",
    border: "border-terracotta/15",
  },
  {
    icon: MapPin,
    label: "Total Riding",
    value: tripMeta.totalDistance,
    color: "text-moss",
    bg: "bg-moss/8",
    border: "border-moss/15",
  },
  {
    icon: Wallet,
    label: "Budget (2 ppl)",
    value: tripMeta.budgetRange,
    color: "text-gold",
    bg: "bg-gold/8",
    border: "border-gold/15",
  },
  {
    icon: Bike,
    label: "Transport",
    value: tripMeta.transport,
    color: "text-coffee",
    bg: "bg-coffee/8",
    border: "border-coffee/15",
  },
  {
    icon: Sun,
    label: "Best Season",
    value: tripMeta.bestSeason,
    color: "text-terracotta",
    bg: "bg-terracotta/8",
    border: "border-terracotta/15",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function StatsBar() {
  return (
    <section id="stats" className="relative z-20 -mt-14 px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={item}
            className={`group glass rounded-2xl border ${stat.border} p-4 text-center shadow-lg shadow-forest/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
          >
            <div className={`w-9 h-9 mx-auto mb-2.5 rounded-xl ${stat.bg} flex items-center justify-center`}>
              <stat.icon className={`w-4.5 h-4.5 ${stat.color}`} />
            </div>
            <p className="text-[10px] text-forest/50 font-semibold uppercase tracking-[0.1em] mb-1">
              {stat.label}
            </p>
            <p className="text-sm font-bold text-forest leading-tight">
              {stat.value}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
