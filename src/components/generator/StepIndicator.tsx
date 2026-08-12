"use client";

import { motion } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const STEPS = [
  { key: "photo", label: "Photo" },
  { key: "make", label: "Make" },
  { key: "export", label: "Export" },
];

export function StepIndicator() {
  const { rawImageUrl, croppedImageUrl } = useGeneratorStore();

  let currentStep = 1;
  if (rawImageUrl && croppedImageUrl) currentStep = 3;
  else if (rawImageUrl) currentStep = 2;

  return (
    <div className="flex items-center justify-center gap-2">
      {STEPS.map((step, index) => {
        const stepNum = index + 1;
        const isActive = stepNum === currentStep;
        const isComplete = stepNum < currentStep;

        return (
          <div key={step.key} className="flex items-center gap-2">
            {index > 0 && (
              <div className="h-px w-6 bg-hh-cream/20 hidden sm:block" />
            )}
            <div className="flex flex-col items-center gap-1">
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  backgroundColor: isActive
                    ? "#F4D35E"
                    : isComplete
                    ? "#1C4735"
                    : "rgba(245, 239, 223, 0.2)",
                }}
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors",
                  isActive ? "text-hh-green-900" : isComplete ? "text-hh-cream" : "text-hh-cream/50"
                )}
              >
                {isComplete ? "✓" : stepNum}
              </motion.div>
              <span
                className={cn(
                  "font-mono text-[10px] font-bold uppercase tracking-wider",
                  isActive ? "text-hh-yellow" : isComplete ? "text-hh-cream/70" : "text-hh-cream/40"
                )}
              >
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
