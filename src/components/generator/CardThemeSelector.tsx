"use client";

import { useGeneratorStore, CardTheme } from "@/lib/store";
import { cn } from "@/lib/utils";

const THEMES: { value: CardTheme; label: string; num: string; colors: string[] }[] = [
  { value: "sunburst", label: "Sunburst", num: "01", colors: ["#0D2820", "#F4D35E", "#E63888"] },
  { value: "arambol", label: "Arambol", num: "02", colors: ["#0A192F", "#FF758F", "#800F2F"] },
  { value: "cyber", label: "Cyber Beach", num: "03", colors: ["#03201A", "#00F5D4", "#FF007F"] },
  { value: "heritage", label: "Portuguese", num: "04", colors: ["#1D3557", "#F1FAEE", "#E63946"] },
  { value: "anjuna", label: "Anjuna", num: "05", colors: ["#051911", "#FFB703", "#FB8500"] },
];

export function CardThemeSelector() {
  const { format, cardTheme, setCardTheme } = useGeneratorStore();

  if (format !== "card") return null;

  return (
    <div className="w-full space-y-3 rounded-2xl border border-white/10 bg-[#052f2c]/90 p-4 shadow-xl backdrop-blur-xl sm:p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-hh-yellow">
            Step 3 · Theme Studio
          </p>
          <h3 className="font-mono text-base font-black uppercase text-white sm:text-lg">
            Choose Beach Vibe
          </h3>
        </div>
        <span className="font-mono text-xs text-white/50">{THEMES.length} Themes</span>
      </div>

      <div className="flex w-full snap-x gap-2.5 overflow-x-auto pb-2">
        {THEMES.map((theme) => {
          const isSelected = cardTheme === theme.value;
          return (
            <button
              key={theme.value}
              type="button"
              onClick={() => setCardTheme(theme.value)}
              className={cn(
                "min-w-[7.5rem] snap-start rounded-2xl border p-3 text-left transition-all duration-200 focus:outline-none",
                isSelected
                  ? "border-hh-yellow bg-hh-yellow/15 shadow-[0_6px_20px_rgba(244,211,94,0.15)]"
                  : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/10"
              )}
            >
              <div className="flex h-7 overflow-hidden rounded-xl border border-white/20">
                {theme.colors.map((c, i) => (
                  <span key={i} className="flex-1" style={{ backgroundColor: c }} />
                ))}
              </div>
              <div className="mt-2 flex items-center justify-between gap-1">
                <span className={cn("font-mono text-xs font-bold truncate", isSelected ? "text-hh-yellow" : "text-white")}>
                  {theme.label}
                </span>
                <span className="font-mono text-[9px] text-white/40">{theme.num}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
