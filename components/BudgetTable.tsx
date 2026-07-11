"use client";

import { motion } from "framer-motion";
import { Receipt } from "lucide-react";
import { budgetItems, budgetTotal } from "@/data/itinerary";

export default function BudgetTable() {
  return (
    <section id="budget" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest mb-2">
            Budget Breakdown
          </h2>
          <p className="text-forest/50 text-sm sm:text-base">
            Estimated costs for 2 people
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="receipt-card bg-cream rounded-2xl border border-coffee/8 overflow-hidden shadow-lg shadow-coffee/5"
        >
          {/* Receipt header */}
          <div className="bg-gradient-to-br from-coffee to-[#3a2015] text-cream p-6 text-center relative overflow-hidden">
            {/* Subtle pattern */}
            <div className="absolute inset-0 opacity-5" style={{
              backgroundImage: "radial-gradient(circle at 50% 50%, white 1px, transparent 1px)",
              backgroundSize: "12px 12px"
            }} />
            <div className="relative z-10">
              <div className="w-10 h-10 mx-auto mb-3 rounded-xl bg-white/10 flex items-center justify-center">
                <Receipt className="w-5 h-5 opacity-80" />
              </div>
              <p className="font-display text-xl font-bold">Trip Expenses</p>
              <p className="text-xs text-cream/50 mt-1.5 tracking-wide">
                Chikkamagaluru · 3 Days / 2 Nights · 2 People
              </p>
            </div>
          </div>

          {/* Dashed separator */}
          <div className="border-b-2 border-dashed border-coffee/10 mx-5" />

          {/* Line items */}
          <div className="p-5 sm:p-6 space-y-0">
            {budgetItems.map((item, i) => (
              <motion.div
                key={item.item}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="flex items-center justify-between py-3 px-2 border-b border-coffee/5 last:border-b-0 rounded-lg hover:bg-coffee/3 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg w-7 text-center">{item.icon}</span>
                  <span className="text-sm sm:text-[15px] text-forest/75">{item.item}</span>
                </div>
                <span className="text-sm sm:text-[15px] font-semibold text-forest tabular-nums">
                  {item.costRange}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Dashed separator */}
          <div className="border-b-2 border-dashed border-coffee/10 mx-5" />

          {/* Total */}
          <div className="p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold text-forest">
                Total (Approx.)
              </span>
              <span className="font-display text-xl sm:text-2xl font-bold gradient-text">
                {budgetTotal}
              </span>
            </div>
            <p className="text-[11px] text-forest/35 mt-3 text-center">
              * Costs are approximate and may vary by season and availability
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
