"use client";

import { motion } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const OPTIONS = [
  { value: "frame" as const, label: "PFP Frame" },
  { value: "card" as const, label: "Builder ID" },
];

export function FormatToggle() {
  const { format, setFormat } = useGeneratorStore();

  return (
    <div className="flex items-center rounded-full border border-hh-cream/30 bg-hh-green-900/50 p-1">
      {OPTIONS.map((option) => (
        <motion.button
          key={option.value}
          type="button"
          onClick={() => setFormat(option.value)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={cn(
            "relative rounded-full px-5 py-3 font-mono text-sm font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900",
            format === option.value
              ? "bg-hh-yellow text-hh-green-900 shadow-stamp"
              : "text-hh-cream/70 hover:text-hh-cream"
          )}
        >
          {format === option.value && (
            <motion.span
              layoutId="format-toggle-pill"
              className="absolute inset-0 rounded-full bg-hh-yellow"
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          )}
          <span className="relative z-10">{option.label}</span>
        </motion.button>
      ))}
    </div>
  );
}
