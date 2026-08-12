"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { drawFrame } from "@/lib/canvas/drawFrame";
import { ExportActions } from "./ExportActions";
import { cn } from "@/lib/utils";

const RING_OPTIONS = [
  { value: "classic" as const, label: "Classic" },
  { value: "night" as const, label: "Night" },
  { value: "punch" as const, label: "Punch" },
];

export function FramePreview() {
  const { croppedImageUrl, format, ringTheme, setRingTheme, frameOptions } = useGeneratorStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (format !== "frame" || !croppedImageUrl || !canvasRef.current) return;

    let cancelled = false;
    setIsDrawing(true);
    setError(null);

    drawFrame(canvasRef.current.getContext("2d")!, croppedImageUrl, 1080, ringTheme, frameOptions)
      .then(() => {
        if (!cancelled) {
          setIsDrawing(false);
          setHasDrawn(true);
          if (navigator.vibrate) navigator.vibrate(10);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setIsDrawing(false);
          setError("Something went wrong drawing your frame. Try a different photo.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [croppedImageUrl, ringTheme, format, frameOptions]);

  if (format !== "frame" || !croppedImageUrl) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full"
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <AnimatePresence mode="wait">
            {isDrawing && !hasDrawn ? (
              <motion.div
                key="skeleton"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex h-[420px] w-[420px] max-w-full items-center justify-center"
              >
                <div className="h-32 w-32 animate-pulse rounded-full bg-hh-green-500/40" />
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-[420px] w-[420px] max-w-full items-center justify-center"
              >
                <div className="rounded-xl border border-red-500/60 bg-red-500/10 p-6 text-center">
                  <p className="font-mono text-sm text-red-200">{error}</p>
                </div>
              </motion.div>
            ) : (
              <motion.canvas
                key="canvas"
                ref={canvasRef}
                width={1080}
                height={1080}
                className="w-full max-w-[420px] aspect-square rounded-full shadow-stamp"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                whileHover={{ scale: 1.02 }}
              />
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/60">
            Ring color
          </span>
          <div className="flex items-center rounded-full border border-hh-cream/30 bg-hh-green-900/50 p-1">
            {RING_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRingTheme(option.value)}
                className={cn(
                  "rounded-full px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900",
                  ringTheme === option.value
                    ? "bg-hh-yellow text-hh-green-900 shadow-stamp"
                    : "text-hh-cream/70 hover:text-hh-cream"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center font-mono text-xs leading-relaxed text-hh-cream/60">
          Your final PFP — ready to post.
        </p>

        <ExportActions canvasRef={canvasRef} filenamePrefix="hh-goa-frame" />
      </div>
    </motion.div>
  );
}
