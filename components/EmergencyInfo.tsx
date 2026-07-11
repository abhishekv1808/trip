"use client";

import { motion } from "framer-motion";
import { Phone, ShieldCheck } from "lucide-react";
import { emergencyContacts } from "@/data/itinerary";

export default function EmergencyInfo() {
  return (
    <section id="emergency" className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-forest mb-2">
            Emergency Info
          </h2>
          <p className="text-forest/50 text-sm sm:text-base">
            Save these numbers before you lose signal in the ghats
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-cream rounded-2xl border border-terracotta/10 overflow-hidden shadow-lg shadow-forest/5"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-forest-deep to-forest p-4 sm:p-5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-white/80" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">Important Contacts</p>
              <p className="text-[11px] text-white/50">Chikkamagaluru Region</p>
            </div>
          </div>

          {/* Contacts */}
          <div className="p-4 sm:p-5 space-y-0">
            {emergencyContacts.map((contact, i) => (
              <motion.a
                key={contact.id}
                href={`tel:${contact.number.replace(/[^0-9+]/g, "")}`}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-center justify-between py-3 px-3 rounded-lg hover:bg-forest/3 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{contact.icon}</span>
                  <span className="text-sm text-forest/80 font-medium">
                    {contact.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-forest tabular-nums">
                    {contact.number}
                  </span>
                  <Phone className="w-3.5 h-3.5 text-moss opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.a>
            ))}
          </div>

          {/* Note */}
          <div className="px-4 sm:px-5 pb-4 sm:pb-5">
            <p className="text-[11px] text-forest/35 text-center bg-forest/3 rounded-lg py-2 px-3">
              💡 Tap any number to call directly · Save these offline before departure
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
