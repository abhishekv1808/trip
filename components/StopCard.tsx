"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Clock,
  MapPin,
  Timer,
  Truck,
  Star,
} from "lucide-react";
import type { Stop } from "@/data/itinerary";
import StopIcon from "./StopIcon";

interface StopCardProps {
  stop: Stop;
  index: number;
}

// Map icon types to accent colors
const accentMap: Record<string, { dot: string; bg: string; text: string; border: string }> = {
  waterfall: { dot: "bg-sky", bg: "bg-sky/8", text: "text-sky", border: "border-sky/20" },
  mountain: { dot: "bg-moss", bg: "bg-moss/8", text: "text-moss", border: "border-moss/20" },
  coffee: { dot: "bg-coffee", bg: "bg-coffee/8", text: "text-coffee", border: "border-coffee/20" },
  temple: { dot: "bg-gold", bg: "bg-gold/8", text: "text-gold", border: "border-gold/20" },
  viewpoint: { dot: "bg-terracotta", bg: "bg-terracotta/8", text: "text-terracotta", border: "border-terracotta/20" },
  lake: { dot: "bg-sky", bg: "bg-sky/8", text: "text-sky", border: "border-sky/20" },
  trek: { dot: "bg-moss", bg: "bg-moss/8", text: "text-moss", border: "border-moss/20" },
  bus: { dot: "bg-forest", bg: "bg-forest/8", text: "text-forest", border: "border-forest/20" },
  hotel: { dot: "bg-gold", bg: "bg-gold/8", text: "text-gold", border: "border-gold/20" },
  food: { dot: "bg-terracotta", bg: "bg-terracotta/8", text: "text-terracotta", border: "border-terracotta/20" },
  bike: { dot: "bg-coffee", bg: "bg-coffee/8", text: "text-coffee", border: "border-coffee/20" },
};

export default function StopCard({ stop, index }: StopCardProps) {
  const [expanded, setExpanded] = useState(false);
  const accent = accentMap[stop.icon || "mountain"] || accentMap.mountain;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className="relative pl-12 md:pl-14 pb-5 last:pb-0"
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-2.5 md:left-3 top-4 w-5 h-5 md:w-6 md:h-6 rounded-full border-[3px] flex items-center justify-center z-10 transition-all duration-300 ${
          stop.jeepRequired
            ? "border-terracotta bg-terracotta/10"
            : expanded
            ? `border-forest bg-forest/10`
            : "border-moss/60 bg-cream"
        } ${stop.highlight && !expanded ? "pulse-glow" : ""}`}
      >
        <div
          className={`w-1.5 h-1.5 md:w-2 md:h-2 rounded-full transition-colors duration-300 ${
            stop.jeepRequired ? "bg-terracotta" : expanded ? "bg-forest" : "bg-moss/60"
          }`}
        />
      </div>

      {/* Card */}
      <div
        className={`stop-card rounded-xl border cursor-pointer select-none overflow-hidden ${
          stop.highlight ? "stop-card-highlight" : ""
        } ${expanded ? "expanded" : ""} ${
          expanded
            ? "bg-white border-forest/12 shadow-xl shadow-forest/8"
            : "bg-cream/90 border-forest/6 hover:border-forest/12"
        }`}
        onClick={() => setExpanded(!expanded)}
      >
        {/* Collapsed header — always visible */}
        <div className="flex items-center justify-between p-3.5 sm:p-4">
          <div className="flex items-center gap-3 min-w-0">
            {/* Icon box */}
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl ${accent.bg} ${accent.border} border flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${expanded ? "scale-110" : ""}`}>
              <StopIcon type={stop.icon} className={`w-4 h-4 sm:w-[18px] sm:h-[18px] ${accent.text}`} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="font-display text-base sm:text-lg font-semibold text-forest truncate">
                  {stop.name}
                </h4>
                {stop.highlight && (
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-gold/10 border border-gold/20 text-gold flex-shrink-0">
                    <Star className="w-2.5 h-2.5 fill-gold" />
                  </span>
                )}
                {stop.jeepRequired && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-terracotta/10 border border-terracotta/15 text-terracotta text-[10px] sm:text-xs font-bold uppercase tracking-wide flex-shrink-0">
                    <Truck className="w-3 h-3" />
                    Jeep
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 mt-0.5 text-xs sm:text-[13px] text-forest/45">
                {stop.arrival && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {stop.arrival}
                  </span>
                )}
                {stop.distanceFromPrev && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {stop.distanceFromPrev}
                  </span>
                )}
              </div>
            </div>
          </div>

          <ChevronDown
            className={`w-4 h-4 text-forest/30 flex-shrink-0 transition-transform duration-300 ${
              expanded ? "rotate-180 text-forest/50" : ""
            }`}
          />
        </div>

        {/* Expanded content */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="px-3.5 sm:px-4 pb-4 pt-0">
                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-forest/8 to-transparent mb-3.5" />

                <div className="space-y-3.5">
                  {/* Time & distance chips */}
                  <div className="flex flex-wrap gap-2">
                    {stop.travelTime && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest/5 border border-forest/8 text-xs text-forest/60 font-medium">
                        <Timer className="w-3.5 h-3.5" />
                        {stop.travelTime} travel
                      </span>
                    )}
                    {stop.timeToSpend && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-moss/8 border border-moss/12 text-xs text-moss font-medium">
                        <Clock className="w-3.5 h-3.5" />
                        Spend {stop.timeToSpend}
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  {stop.description && (
                    <p className="text-sm text-forest/65 leading-relaxed">
                      {stop.description}
                    </p>
                  )}

                  {/* Open in Maps button */}
                  <a
                    href={stop.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-terracotta to-terracotta-light text-white text-xs sm:text-sm font-semibold hover:shadow-lg hover:shadow-terracotta/25 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
