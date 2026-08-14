"use client";

import { useGeneratorStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const STEPS = [
  { num: "01", label: "Photo" },
  { num: "02", label: "Details" },
  { num: "03", label: "Theme" },
  { num: "04", label: "Preview" },
  { num: "05", label: "Export" },
];

export function StepIndicator() {
  const { rawImageUrl, croppedImageUrl } = useGeneratorStore();

  let activeStep = 1;
  if (croppedImageUrl) activeStep = 4;
  else if (rawImageUrl) activeStep = 2;

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.14em] text-white/50 min-w-max">
        {STEPS.map((step, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < activeStep;
          const isCurrent = stepNum === activeStep;

          return (
            <div key={step.num} className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "grid h-6 w-6 place-items-center rounded-full border font-mono text-[9px] font-bold transition-all",
                    isCurrent
                      ? "border-hh-yellow bg-hh-yellow text-hh-green-900 shadow-[0_0_10px_#F4D35E]"
                      : isDone
                      ? "border-hh-green-300 bg-hh-green-500 text-white"
                      : "border-white/20 bg-white/5 text-white/40"
                  )}
                >
                  {isDone ? "✓" : step.num}
                </span>
                <span className={cn(isCurrent ? "font-bold text-hh-yellow" : isDone ? "text-white/80" : "text-white/40")}>
                  {step.label}
                </span>
              </div>
              {idx < STEPS.length - 1 && (
                <span className="h-px w-4 bg-white/15 sm:w-6" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
