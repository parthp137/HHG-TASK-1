"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { drawFrame } from "@/lib/canvas/drawFrame";
import { ExportActions } from "./ExportActions";

export function FramePreview() {
  const { croppedImageUrl, format, ringTheme, frameOptions } = useGeneratorStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);

  // 3D tilt state
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 50 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const ry = (px - 0.5) * 22; // max 11 deg y-axis
    const rx = (0.5 - py) * 22; // max 11 deg x-axis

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
    if (format !== "frame" || !canvasRef.current) return;

    let cancelled = false;
    setIsDrawing(true);

    drawFrame(canvasRef.current.getContext("2d")!, croppedImageUrl, 1080, ringTheme, frameOptions)
      .then(() => {
        if (!cancelled) {
          setIsDrawing(false);
          setHasDrawn(true);
        }
      })
      .catch((err) => {
        console.error("Frame render error:", err);
        if (!cancelled) {
          setIsDrawing(false);
          setHasDrawn(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [croppedImageUrl, ringTheme, format, frameOptions]);

  if (format !== "frame") return null;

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
            PFP Frame Preview
          </h3>
        </div>
      </div>

      {/* 3D Tilt Frame Wrapper */}
      <div className="card-3d-perspective relative flex flex-col items-center py-4">
        <div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="card-3d-wrapper relative w-full max-w-[360px] cursor-grab active:cursor-grabbing"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Specular Light Overlay */}
          <div
            className="pointer-events-none select-none absolute inset-0 z-10 rounded-full transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${tilt.sheenX}% ${tilt.sheenY}%, rgba(255,255,255,0.3) 0%, rgba(244,211,94,0.18) 40%, transparent 70%)`,
              opacity: tilt.rx !== 0 || tilt.ry !== 0 ? 0.9 : 0.2,
            }}
          />

          <AnimatePresence mode="wait">
            {isDrawing && !hasDrawn ? (
              <motion.div
                key="skeleton"
                className="flex aspect-square w-full items-center justify-center rounded-full bg-black/40"
              >
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-hh-yellow border-t-transparent" />
              </motion.div>
            ) : (
              <canvas
                ref={canvasRef}
                width={1080}
                height={1080}
                className="w-full aspect-square rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.6)] border border-white/20"
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      <p className="text-center font-mono text-[11px] text-white/60">
        Hover/drag frame to experience 3D holographic sheen physics.
      </p>

      {/* Step 5 Export Actions */}
      <div className="relative z-20 pt-2 border-t border-white/10">
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-hh-yellow text-center">
          Step 5 · Download & Share
        </p>
        <ExportActions canvasRef={canvasRef} filenamePrefix="hh-goa-pfp-frame" />
      </div>
    </motion.div>
  );
}
