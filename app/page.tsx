"use client";

import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import DayTabs from "@/components/DayTabs";
import DayTimeline from "@/components/DayTimeline";
import BudgetTable from "@/components/BudgetTable";
import PackingChecklist from "@/components/PackingChecklist";
import ProTips from "@/components/ProTips";
import EmergencyInfo from "@/components/EmergencyInfo";
import Footer from "@/components/Footer";
import ScrollProgressRail from "@/components/ScrollProgressRail";
import SectionDivider from "@/components/SectionDivider";
import { days } from "@/data/itinerary";

export default function Home() {
  const [activeDay, setActiveDay] = useState(days[0].id);

  // Two-way scroll sync: update active day based on scroll position
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    days.forEach((day) => {
      const el = document.getElementById(day.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveDay(day.id);
          }
        },
        {
          rootMargin: "-30% 0px -60% 0px",
          threshold: 0,
        }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <main className="flex-1">
      <ScrollProgressRail />

      {/* Hero */}
      <Hero />

      {/* Stats bar */}
      <StatsBar />

      {/* Day navigation + timelines */}
      <div className="mt-14 sm:mt-18">
        <DayTabs activeDay={activeDay} onDayChange={setActiveDay} />

        {/* Day section divider decoration */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent mt-2" />
        </div>

        {/* Day timelines */}
        {days.map((day) => (
          <DayTimeline key={day.id} day={day} />
        ))}
      </div>

      <SectionDivider emoji="💰" />

      {/* Budget */}
      <BudgetTable />

      <SectionDivider emoji="🎒" />

      {/* Packing Checklist */}
      <PackingChecklist />

      <SectionDivider emoji="💡" />

      {/* Pro Tips */}
      <ProTips />

      <SectionDivider emoji="🚨" />

      {/* Emergency Info */}
      <EmergencyInfo />

      {/* Footer */}
      <Footer />
    </main>
  );
}
