"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { drawCard } from "@/lib/canvas/drawCard";
import { ExportActions } from "./ExportActions";

export function CardPreview() {
  const { croppedImageUrl, format, mode, builderDetails, cardTheme, showLanyard, setShowLanyard } = useGeneratorStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 3D tilt state
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const ry = (px - 0.5) * 20; // max 10 deg y-axis
    const rx = (0.5 - py) * 20; // max 10 deg x-axis

    setTilt({
      rx,
      ry,
      sheenX: Math.round(px * 100),
      sheenY: Math.round(py * 100),
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, sheenX: 50, sheenY: 50 });
  }, []);

  useEffect(() => {
    if (format !== "card" || !canvasRef.current) return;

    let cancelled = false;
    const timeout = setTimeout(async () => {
      setIsDrawing(true);
      setError(null);
      try {
        await drawCard(
          canvasRef.current!.getContext("2d")!,
          croppedImageUrl,
          {
            name: builderDetails.name || "Your Name",
            role: builderDetails.role || "Frontend Engineer",
            title: builderDetails.title || "Goa Growth Hacker",
            handle: builderDetails.handle || "yourhandle",
            motto: builderDetails.motto,
            squadName: builderDetails.squadName,
            teammateName: builderDetails.teammateName,
            teammateRole: builderDetails.teammateRole,
          },
          1080,
          1440,
          cardTheme,
          mode
        );
        if (!cancelled) {
          setIsDrawing(false);
          setHasDrawn(true);
        }
      } catch (err) {
        if (!cancelled) {
          setIsDrawing(false);
          setError(err instanceof Error ? err.message : "Error drawing card");
        }
      }
    }, 50);

    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [croppedImageUrl, builderDetails, format, cardTheme, mode]);

  if (format !== "card") return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="relative z-10 w-full space-y-4 rounded-2xl border border-white/15 bg-white/[0.04] p-4 shadow-2xl backdrop-blur-2xl sm:p-6"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-hh-yellow">
            Step 4 · Live Preview
          </p>
          <h3 className="font-mono text-base font-black uppercase text-white sm:text-lg">
            Builder ID Pass
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setShowLanyard(!showLanyard)}
          className="relative z-20 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold uppercase text-white transition hover:border-hh-yellow hover:text-hh-yellow"
        >
          {showLanyard ? "🎗️ Hide Ribbon" : "🎗️ Show Ribbon"}
        </button>
      </div>

      {/* 3D Tilt Card Wrapper */}
      <div className="card-3d-perspective relative flex flex-col items-center py-2">
        {/* Physical Lanyard Strap */}
        {showLanyard && (
          <div className="relative -mb-3 flex flex-col items-center z-20 pointer-events-none">
            <div className="h-10 w-4 rounded-t-sm border border-hh-yellow/40 bg-gradient-to-b from-hh-pink via-hh-yellow to-hh-green-500 shadow-md" />
            <div className="h-3 w-8 rounded-full border border-white/40 bg-black/80 shadow-inner" />
          </div>
        )}

        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="card-3d-wrapper relative w-full max-w-[340px] cursor-grab active:cursor-grabbing"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Specular Light & Holographic Glare Overlay */}
          <div
            className="pointer-events-none select-none absolute inset-0 z-10 rounded-2xl transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,0.28) 0%, rgba(244,211,94,0.18) 35%, transparent 70%)`,
              opacity: tilt.rx !== 0 || tilt.ry !== 0 ? 0.9 : 0.3,
            }}
          />

          <AnimatePresence mode="wait">
            {isDrawing && !hasDrawn ? (
              <motion.div
                key="skeleton"
                className="flex aspect-[3/4] w-full items-center justify-center rounded-2xl bg-black/40"
              >
                <div className="h-10 w-10 animate-spin rounded-full border-2 border-hh-yellow border-t-transparent" />
              </motion.div>
            ) : error ? (
              <div className="flex aspect-[3/4] w-full items-center justify-center rounded-2xl bg-red-500/10 p-4 text-center">
                <p className="font-mono text-xs text-red-200">{error}</p>
              </div>
            ) : (
              <canvas
                ref={canvasRef}
                width={1080}
                height={1440}
                className="w-full aspect-[3/4] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-white/20"
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="text-center font-mono text-[11px] text-white/60">
        Hover/drag card to experience 3D holographic sheen lighting physics.
      </p>

      {/* Step 5 Export Actions */}
      <div className="relative z-20 pt-2 border-t border-white/10">
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-hh-yellow text-center">
          Step 5 · Download & Share
        </p>
        <ExportActions canvasRef={canvasRef} filenamePrefix="hh-goa-builder-pass" />
      </div>
    </motion.div>
  );
}
