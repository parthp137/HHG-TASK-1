"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import Image from "next/image";

export function XPreviewMockup() {
  const { showXPreview, setShowXPreview, croppedImageUrl, format } = useGeneratorStore();
  const [isVisible, setIsVisible] = useState(true);

  if (format !== "frame") return null;

  const handleToggle = () => {
    if (showXPreview) {
      setIsVisible(false);
      setTimeout(() => setShowXPreview(false), 300);
    } else {
      setShowXPreview(true);
      setIsVisible(true);
    }
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
          Preview on X
        </label>
        <button
          type="button"
          onClick={handleToggle}
          className={cn(
            "flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all",
            showXPreview
              ? "border-hh-yellow bg-hh-yellow/20 text-hh-yellow"
              : "border-hh-cream/30 text-hh-cream/70 hover:border-hh-cream/60"
          )}
        >
          {showXPreview ? "Hide preview" : "Show preview"}
        </button>
      </div>

      {isVisible && showXPreview && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="overflow-hidden"
        >
          <div className="flex justify-center py-6">
            <div className="relative w-72 rounded-3xl border-4 border-hh-cream/20 bg-hh-green-900 p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-hh-cream/30">
                  {croppedImageUrl ? (
                    <Image src={croppedImageUrl} alt="Profile preview" fill className="object-cover" sizes="56px" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-hh-green-500/40" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="h-3 w-24 rounded bg-hh-cream/20" />
                  <div className="mt-2 h-2 w-16 rounded bg-hh-cream/10" />
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <div className="h-2 flex-1 rounded bg-hh-cream/10" />
                <div className="h-2 w-8 rounded bg-hh-cream/10" />
              </div>
              <div className="mt-2 flex gap-2">
                <div className="h-2 flex-1 rounded bg-hh-cream/10" />
                <div className="h-2 w-12 rounded bg-hh-cream/10" />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

