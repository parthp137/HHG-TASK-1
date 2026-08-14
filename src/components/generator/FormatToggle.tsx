"use client";

import { useGeneratorStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function FormatToggle() {
  const { format, setFormat, mode, setMode } = useGeneratorStore();

  return (
    <div className="relative z-10 w-full space-y-4">
      {/* Format Selection Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setFormat("card")}
          className={cn(
            "relative z-20 cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-hh-yellow/40",
            format === "card"
              ? "border-hh-yellow bg-hh-yellow/15 shadow-[0_8px_24px_rgba(244,211,94,0.15)]"
              : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.08]"
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <span className={cn("text-[10px] font-bold uppercase tracking-[0.25em]", format === "card" ? "text-hh-yellow" : "text-white/40")}>
              Format A
            </span>
            <span className={cn("h-3 w-3 rounded-full border transition-all", format === "card" ? "border-hh-yellow bg-hh-yellow shadow-[0_0_10px_#F4D35E]" : "border-white/30")} />
          </div>
          <h3 className="mt-2 font-mono text-base font-bold uppercase tracking-wide text-white">
            🪪 Builder ID Pass
          </h3>
          <p className="mt-1 font-mono text-xs leading-relaxed text-white/60">
            Vertical event pass badge with name, role, title, X handle & beach graphics.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setFormat("frame")}
          className={cn(
            "relative z-20 cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-hh-yellow/40",
            format === "frame"
              ? "border-hh-yellow bg-hh-yellow/15 shadow-[0_8px_24px_rgba(244,211,94,0.15)]"
              : "border-white/10 bg-white/[0.04] hover:border-white/20 hover:bg-white/[0.08]"
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <span className={cn("text-[10px] font-bold uppercase tracking-[0.25em]", format === "frame" ? "text-hh-yellow" : "text-white/40")}>
              Format B
            </span>
            <span className={cn("h-3 w-3 rounded-full border transition-all", format === "frame" ? "border-hh-yellow bg-hh-yellow shadow-[0_0_10px_#F4D35E]" : "border-white/30")} />
          </div>
          <h3 className="mt-2 font-mono text-base font-bold uppercase tracking-wide text-white">
            ⭕ PFP Frame / Overlay
          </h3>
          <p className="mt-1 font-mono text-xs leading-relaxed text-white/60">
            Circular HH Goa 2026 profile picture frame with stickers & collar text.
          </p>
        </button>
      </div>

      {/* Mode Switcher: Solo vs Squad */}
      {format === "card" && (
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-2xl">
          <span className="pl-1 font-mono text-xs font-bold uppercase tracking-wider text-white/70">
            Pass Mode:
          </span>
          <div className="flex items-center gap-1 rounded-lg bg-black/40 p-1">
            <button
              type="button"
              onClick={() => setMode("solo")}
              className={cn(
                "cursor-pointer rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold uppercase transition-all",
                mode === "solo"
                  ? "bg-hh-yellow text-hh-green-900 shadow-sm"
                  : "text-white/60 hover:text-white"
              )}
            >
              👤 Solo Builder
            </button>
            <button
              type="button"
              onClick={() => setMode("squad")}
              className={cn(
                "cursor-pointer rounded-lg px-3.5 py-1.5 font-mono text-xs font-bold uppercase transition-all",
                mode === "squad"
                  ? "bg-hh-pink text-white shadow-sm"
                  : "text-white/60 hover:text-white"
              )}
            >
              👥 Team Squad Pass
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
