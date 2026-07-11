"use client";

export default function SectionDivider({ emoji }: { emoji?: string }) {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-2">
      <div className="section-ornament">
        {emoji ? (
          <span className="text-sm opacity-40">{emoji}</span>
        ) : (
          <span className="w-1.5 h-1.5 rounded-full bg-gold/30" />
        )}
      </div>
    </div>
  );
}
