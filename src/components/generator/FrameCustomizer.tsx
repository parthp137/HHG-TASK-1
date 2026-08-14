"use client";

import { useCallback } from "react";
import { useGeneratorStore, RingTheme } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

const ALL_STICKERS: { id: string; label: string; icon: string }[] = [
  { id: "palm", label: "Palm Leaf", icon: "🌴" },
  { id: "sun", label: "Sun Ray", icon: "☀️" },
  { id: "stamp", label: "गोवा Badge", icon: "📍" },
  { id: "starfish", label: "Starburst", icon: "⭐" },
  { id: "wave", label: "Ocean Crest", icon: "🌊" },
];

const RING_THEMES: { value: RingTheme; label: string; colors: string[] }[] = [
  { value: "sunburst", label: "Gold Sunburst", colors: ["#F4D35E", "#E63888"] },
  { value: "cyber", label: "Cyber Emerald", colors: ["#00F5D4", "#FF007F"] },
  { value: "arambol", label: "Arambol Sunset", colors: ["#FF758F", "#800F2F"] },
  { value: "heritage", label: "Portuguese Navy", colors: ["#457B9D", "#E63946"] },
  { value: "anjuna", label: "Anjuna Gold", colors: ["#FFB703", "#FB8500"] },
];

const BG_OPTIONS = [
  { value: "transparent" as const, label: "Clear PNG", preview: "bg-transparent border-dashed" },
  { value: "white" as const, label: "White", preview: "bg-white" },
  { value: "green" as const, label: "Dark Emerald", preview: "bg-[#0D2820]" },
  { value: "sunset" as const, label: "Sunset Gradient", preview: "bg-gradient-to-b from-[#0D2820] via-[#E63888] to-[#F4D35E]" },
];

export function FrameCustomizer() {
  const { format, ringTheme, setRingTheme, frameOptions, setFrameOptions } = useGeneratorStore();

  const toggleSticker = useCallback(
    (id: string) => {
      setFrameOptions({
        stickers: frameOptions.stickers.includes(id as any)
          ? frameOptions.stickers.filter((s) => s !== id)
          : [...frameOptions.stickers, id as any],
      });
    },
    [frameOptions.stickers, setFrameOptions]
  );

  if (format !== "frame") return null;

  return (
    <div className="relative z-10 w-full space-y-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 shadow-xl backdrop-blur-2xl sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-hh-yellow">
            Step 3 · Frame Customizer
          </p>
          <h3 className="font-mono text-base font-black uppercase text-white sm:text-lg">
            Personalize PFP Frame
          </h3>
        </div>
        <Sparkles className="h-5 w-5 text-hh-yellow" />
      </div>

      {/* Ring Color Theme Selector */}
      <div className="space-y-2">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
          Ring Theme
        </label>
        <div className="flex flex-wrap gap-2">
          {RING_THEMES.map((theme) => {
            const isSelected = ringTheme === theme.value;
            return (
              <button
                key={theme.value}
                type="button"
                onClick={() => setRingTheme(theme.value)}
                className={cn(
                  "relative z-20 cursor-pointer flex items-center gap-2 rounded-xl border px-3 py-2 font-mono text-xs font-bold uppercase transition-all",
                  isSelected
                    ? "border-hh-yellow bg-hh-yellow/20 text-hh-yellow shadow-[0_0_12px_rgba(244,211,94,0.15)]"
                    : "border-white/15 bg-white/5 text-white/70 hover:border-white/30"
                )}
              >
                <div className="flex h-3.5 w-7 overflow-hidden rounded-full border border-white/20">
                  <span className="flex-1" style={{ backgroundColor: theme.colors[0] }} />
                  <span className="flex-1" style={{ backgroundColor: theme.colors[1] }} />
                </div>
                <span>{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Sticker Badges Selection */}
      <div className="space-y-2">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
          Sticker Badges on Ring
        </label>
        <div className="flex flex-wrap gap-2">
          {ALL_STICKERS.map((sticker) => {
            const isActive = frameOptions.stickers.includes(sticker.id as any);
            return (
              <button
                key={sticker.id}
                type="button"
                onClick={() => toggleSticker(sticker.id)}
                className={cn(
                  "relative z-20 cursor-pointer flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-xs font-bold uppercase transition-all",
                  isActive
                    ? "border-hh-yellow bg-hh-yellow text-hh-green-900 shadow-sm"
                    : "border-white/15 bg-white/5 text-white/70 hover:border-white/30"
                )}
              >
                <span>{sticker.icon}</span>
                <span>{sticker.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Name on Arc Collar */}
      <div className="space-y-1.5">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
          Bottom Collar Arc Text
        </label>
        <input
          type="text"
          value={frameOptions.nameOnCollar}
          onChange={(e) =>
            setFrameOptions({ nameOnCollar: e.target.value.slice(0, 24) })
          }
          placeholder="e.g. YOUR NAME or @HANDLE"
          maxLength={24}
          className="relative z-20 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-mono text-sm text-white placeholder:text-white/35 outline-none transition focus:border-hh-yellow focus:ring-2 focus:ring-hh-yellow/20"
        />
      </div>

      {/* Frame Background Fill */}
      <div className="space-y-2">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
          Frame Fill Background
        </label>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {BG_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFrameOptions({ bgColor: option.value })}
              className={cn(
                "relative z-20 cursor-pointer flex flex-col items-center gap-1.5 rounded-xl border p-2.5 font-mono text-xs font-bold uppercase transition-all",
                frameOptions.bgColor === option.value
                  ? "border-hh-yellow bg-hh-yellow/20 text-hh-yellow"
                  : "border-white/15 bg-white/5 text-white/70 hover:border-white/30"
              )}
            >
              <div className={cn("h-6 w-6 rounded-full border border-white/20", option.preview)} />
              <span className="text-[10px]">{option.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
