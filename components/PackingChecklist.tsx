"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { CheckSquare, RotateCcw } from "lucide-react";
import { packingItems } from "@/data/itinerary";

const STORAGE_KEY = "chikka-trip-packing";

export default function PackingChecklist() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setChecked(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
      // ignore
    }
  }, [checked]);

  const toggle = useCallback((id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const resetAll = useCallback(() => {
    setChecked({});
  }, []);

  const totalItems = packingItems.length;
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const progress = totalItems > 0 ? (checkedCount / totalItems) * 100 : 0;

  // Group items by category
  const categories = packingItems.reduce<Record<string, typeof packingItems>>(
    (acc, item) => {
      if (!acc[item.category]) acc[item.category] = [];
      acc[item.category].push(item);
      return acc;
    },
    {},
  );

  const categoryEmojis: Record<string, string> = {
    Essentials: "📋",
    Clothing: "👕",
    Gear: "🎒",
    Health: "💊",
  };

  return (
    <section id="packing" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest mb-2">
            Packing Checklist
          </h2>
          <p className="text-forest/50 text-sm sm:text-base">
            Tap items as you pack — progress is saved automatically
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-cream rounded-2xl border border-forest/8 overflow-hidden shadow-lg shadow-forest/5"
        >
          {/* Progress header */}
          <div className="p-5 sm:p-6 border-b border-forest/5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-moss/10 flex items-center justify-center">
                  <CheckSquare className="w-4 h-4 text-moss" />
                </div>
                <div>
                  <p className="text-sm font-bold text-forest">
                    {checkedCount} / {totalItems} packed
                  </p>
                  <p className="text-[11px] text-forest/40">
                    {checkedCount === totalItems
                      ? "All packed! You're ready 🎉"
                      : `${totalItems - checkedCount} items remaining`}
                  </p>
                </div>
              </div>
              {checkedCount > 0 && (
                <button
                  onClick={resetAll}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-forest/50 hover:text-forest hover:bg-forest/5 transition-colors font-medium"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              )}
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 rounded-full bg-forest/5 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-moss to-terracotta"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Categories */}
          <div className="p-4 sm:p-6 space-y-5">
            {Object.entries(categories).map(([category, items]) => {
              const catChecked = items.filter((i) => checked[i.id]).length;
              const allCatChecked = catChecked === items.length;

              return (
                <div key={category}>
                  {/* Category header */}
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="text-sm">{categoryEmojis[category] || "📦"}</span>
                    <span className="text-xs font-bold text-forest/60 uppercase tracking-[0.1em]">
                      {category}
                    </span>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full ${
                      allCatChecked
                        ? "bg-moss/15 text-moss"
                        : "bg-forest/5 text-forest/35"
                    }`}>
                      {catChecked}/{items.length}
                    </span>
                  </div>

                  {/* Items */}
                  <div className="space-y-0">
                    {items.map((item) => (
                      <label
                        key={item.id}
                        className={`flex items-center gap-3 py-2.5 px-3 rounded-lg cursor-pointer transition-all duration-200 ${
                          checked[item.id]
                            ? "bg-moss/5"
                            : "hover:bg-forest/3"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="packing-check"
                          checked={!!checked[item.id]}
                          onChange={() => toggle(item.id)}
                        />
                        <span
                          className={`text-sm transition-all duration-200 ${
                            checked[item.id]
                              ? "text-forest/35 line-through"
                              : "text-forest/80"
                          }`}
                        >
                          {item.item}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
