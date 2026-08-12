"use client";

import { useGeneratorStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const THEMES = [
  { value: "sunset" as const, label: "Sunset", preview: "bg-hh-green-700" },
  { value: "beach" as const, label: "Beach", preview: "bg-hh-green-500" },
  { value: "parchment" as const, label: "Parchment", preview: "bg-[#3E2723]" },
  { value: "hhgoa24" as const, label: "HHGOA24", preview: "bg-hh-pink" },
];

export function CardThemeSelector() {
  const { format, cardTheme, setCardTheme } = useGeneratorStore();

  if (format !== "card") return null;

  return (
    <div className="w-full space-y-2">
      <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
        Card theme
      </label>
      <div className="flex flex-wrap gap-2">
        {THEMES.map((theme) => (
          <button
            key={theme.value}
            type="button"
            onClick={() => setCardTheme(theme.value)}
            className={cn(
              "flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all",
              cardTheme === theme.value
                ? "border-hh-yellow bg-hh-yellow/20 text-hh-yellow"
                : "border-hh-cream/30 text-hh-cream/70 hover:border-hh-cream/60"
            )}
          >
            <span
              className={cn("h-4 w-4 rounded-full border border-white/20", theme.preview)}
            />
            {theme.label}
          </button>
        ))}
      </div>
    </div>
  );
}
