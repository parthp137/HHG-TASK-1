"use client";

import { useCallback } from "react";
import { useGeneratorStore, type StickerId } from "@/lib/store";
import { cn } from "@/lib/utils";

const ALL_STICKERS: { id: StickerId; label: string; icon: string }[] = [
  { id: "palm", label: "Palm", icon: "🌴" },
  { id: "sun", label: "Sun", icon: "☀️" },
  { id: "stamp", label: "Stamp", icon: "📍" },
  { id: "starfish", label: "Starfish", icon: "⭐" },
];

const BG_OPTIONS = [
  { value: "transparent" as const, label: "Clear", color: "bg-transparent border-hh-cream/30" },
  { value: "white" as const, label: "White", color: "bg-white" },
  { value: "green" as const, label: "Green", color: "bg-hh-green-700" },
];

export function FrameCustomizer() {
  const { format, frameOptions, setFrameOptions } = useGeneratorStore();

  const toggleSticker = useCallback(
    (id: StickerId) => {
      setFrameOptions({
        stickers: frameOptions.stickers.includes(id)
          ? frameOptions.stickers.filter((s) => s !== id)
          : [...frameOptions.stickers, id],
      });
    },
    [frameOptions.stickers, setFrameOptions]
  );

  if (format !== "frame") return null;

  return (
    <div className="w-full space-y-4">
      <div className="space-y-2">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
          Stickers
        </label>
        <div className="flex flex-wrap gap-2">
          {ALL_STICKERS.map((sticker) => {
            const isActive = frameOptions.stickers.includes(sticker.id);
            return (
              <button
                key={sticker.id}
                type="button"
                onClick={() => toggleSticker(sticker.id)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all",
                  isActive
                    ? "border-hh-yellow bg-hh-yellow/20 text-hh-yellow"
                    : "border-hh-cream/30 text-hh-cream/70 hover:border-hh-cream/60"
                )}
              >
                <span className="text-base">{sticker.icon}</span>
                <span>{sticker.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
          Name on collar
        </label>
        <input
          type="text"
          value={frameOptions.nameOnCollar}
          onChange={(e) =>
            setFrameOptions({ nameOnCollar: e.target.value.slice(0, 20) })
          }
          placeholder="Your name"
          maxLength={20}
          className="w-full rounded-xl border border-hh-cream/30 bg-hh-green-900/60 px-4 py-3 font-mono text-sm text-hh-cream placeholder:text-hh-cream/40 outline-none transition-colors focus:border-hh-yellow focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
        />
        <p className="font-mono text-[10px] text-hh-cream/40">
          {frameOptions.nameOnCollar.length}/20
        </p>
      </div>

      <div className="space-y-2">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
          Background
        </label>
        <div className="flex gap-2">
          {BG_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setFrameOptions({ bgColor: option.value })}
              className={cn(
                "flex-1 rounded-xl border-2 px-3 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-all",
                frameOptions.bgColor === option.value
                  ? "border-hh-yellow bg-hh-yellow/20 text-hh-yellow"
                  : "border-hh-cream/30 text-hh-cream/70 hover:border-hh-cream/60"
              )}
            >
              <div className={cn("mx-auto mb-2 h-6 w-6 rounded border", option.color)} />
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
