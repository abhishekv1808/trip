"use client";

import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { proTips } from "@/data/itinerary";

export default function ProTips() {
  return (
    <section id="tips" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest mb-2">
            Pro Tips
          </h2>
          <p className="text-forest/50 text-sm sm:text-base">
            Things we wish someone told us before the trip
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-cream rounded-2xl border border-gold/15 overflow-hidden shadow-lg shadow-gold/5"
        >
          {/* Header */}
          <div className="p-5 sm:p-6 border-b border-gold/10">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center">
                <Lightbulb className="w-4 h-4 text-gold" />
              </div>
              <span className="text-xs font-bold text-gold uppercase tracking-[0.12em]">
                Good to know
              </span>
            </div>
          </div>

          {/* Tips */}
          <ul className="p-4 sm:p-6 space-y-0">
            {proTips.map((tip, i) => (
              <motion.li
                key={tip.id}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="flex items-start gap-3 py-3 px-3 rounded-lg hover:bg-gold/5 transition-colors"
              >
                <span className="text-base flex-shrink-0 mt-0.5">{tip.emoji || "✅"}</span>
                <p className="text-sm sm:text-[15px] text-forest/75 leading-relaxed">
                  {tip.text}
                </p>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
