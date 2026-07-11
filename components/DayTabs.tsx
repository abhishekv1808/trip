"use client";

import { useEffect, useRef, useState } from "react";
import { days } from "@/data/itinerary";

interface DayTabsProps {
  activeDay: string;
  onDayChange: (dayId: string) => void;
}

export default function DayTabs({ activeDay, onDayChange }: DayTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isSticky, setIsSticky] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // Detect when tabs become sticky
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSticky(!entry.isIntersecting);
      },
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Auto-scroll active pill into view on mobile
  useEffect(() => {
    if (!scrollRef.current) return;
    const activeEl = scrollRef.current.querySelector(
      `[data-day="${activeDay}"]`,
    );
    if (activeEl) {
      activeEl.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeDay]);

  const handleClick = (dayId: string) => {
    onDayChange(dayId);
    const el = document.getElementById(dayId);
    if (el) {
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Sentinel element to detect sticky state */}
      <div ref={sentinelRef} className="h-0" />

      <nav
        className={`sticky top-0 z-40 transition-all duration-300 no-print ${
          isSticky
            ? "bg-mist/90 backdrop-blur-xl shadow-lg shadow-forest/5 py-3 border-b border-forest/5"
            : "py-4"
        }`}
      >
        <div
          ref={scrollRef}
          className="max-w-4xl mx-auto flex gap-2 px-4 sm:px-6 overflow-x-auto scrollbar-hide"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {days.map((day) => {
            const isActive = activeDay === day.id;
            return (
              <button
                key={day.id}
                data-day={day.id}
                onClick={() => handleClick(day.id)}
                className={`day-pill flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap border transition-all ${
                  isActive
                    ? "day-pill-active border-terracotta/20"
                    : "bg-cream/80 border-forest/8 text-forest/70 hover:bg-cream hover:text-forest hover:border-forest/15 hover:shadow-md hover:shadow-forest/5"
                }`}
              >
                <span className="mr-1.5">{day.emoji}</span>
                <span className="mr-1.5">{day.label}</span>
                <span
                  className={`text-xs font-normal ${
                    isActive ? "text-white/75" : "text-forest/40"
                  }`}
                >
                  · {day.title}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
