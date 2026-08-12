"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { drawCard } from "@/lib/canvas/drawCard";
import { ExportActions } from "./ExportActions";

export function CardPreview() {
  const { croppedImageUrl, format, builderDetails, cardTheme } = useGeneratorStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (format !== "card" || !croppedImageUrl || !canvasRef.current) return;

    let cancelled = false;
    const timeout = setTimeout(async () => {
      setIsDrawing(true);
      setError(null);
      try {
        await drawCard(
          canvasRef.current!.getContext("2d")!,
          croppedImageUrl,
          builderDetails,
          1080,
          1440,
          cardTheme
        );
        if (!cancelled) {
          setIsDrawing(false);
          setHasDrawn(true);
          if (navigator.vibrate) navigator.vibrate(10);
        }
      } catch (err) {
        if (!cancelled) {
          setIsDrawing(false);
          setError(err instanceof Error ? err.message : "Something went wrong drawing your card. Try a different photo.");
        }
      }
    }, 80);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [croppedImageUrl, builderDetails, format, cardTheme]);

  if (format !== "card" || !croppedImageUrl) return null;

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
                className="flex h-[480px] w-[320px] max-w-full items-center justify-center"
              >
                <div className="h-24 w-24 animate-pulse rounded-2xl bg-hh-green-500/40" />
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-[480px] w-[320px] max-w-full items-center justify-center"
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
                height={1440}
                className="w-full max-w-[360px] aspect-[3/4] rounded-2xl shadow-stamp"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                whileHover={{ scale: 1.02 }}
              />
            )}
          </AnimatePresence>
        </div>

        <p className="text-center font-mono text-xs leading-relaxed text-hh-cream/60">
          Your Goa-ready ID — ready to post.
        </p>

        <ExportActions canvasRef={canvasRef} filenamePrefix="hh-goa-builder-id" />
      </div>
    </motion.div>
  );
}
