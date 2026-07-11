"use client";

import { motion } from "framer-motion";
import { Share2, Printer, Mountain, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleShare = async () => {
    const shareData = {
      title: "Chikkamagaluru Trip Itinerary",
      text: "Check out this 3-day Chikkamagaluru trip itinerary — waterfalls, peaks, coffee estates & more!",
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      }
    } catch {
      // User cancelled share
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="footer" className="bg-gradient-to-b from-forest-deep to-[#111f10] text-cream/80 no-print">
      {/* CTA Section */}
      <div className="border-b border-cream/5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center"
        >
          <div className="animate-float inline-block mb-5">
            <Mountain className="w-12 h-12 mx-auto text-gold/60" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-cream mb-4">
            Have an incredible trip! 🌄
          </h2>
          <p className="text-cream/40 text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Bookmark this page and open it on your phone the morning of the trip.
            All Google Maps links work offline too!
          </p>

          <div className="flex items-center justify-center gap-3 flex-wrap">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-terracotta to-terracotta-light text-white text-sm font-semibold hover:shadow-xl hover:shadow-terracotta/30 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Share2 className="w-4 h-4" />
              Share Itinerary
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cream/8 text-cream border border-cream/15 text-sm font-semibold hover:bg-cream/15 transition-all duration-300 hover:-translate-y-0.5"
            >
              <Printer className="w-4 h-4" />
              Print
            </button>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cream/8 text-cream border border-cream/15 text-sm font-semibold hover:bg-cream/15 transition-all duration-300 hover:-translate-y-0.5"
            >
              <ArrowUp className="w-4 h-4" />
              Back to Top
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-cream/20">
        <p className="flex items-center gap-1.5">
          Made with <Heart className="w-3 h-3 text-terracotta/60 fill-terracotta/60" /> for the hills
        </p>
        <p>Not affiliated with any travel agency — just two friends & a scooter</p>
      </div>
    </footer>
  );
}
