"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { useGeneratorStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const SAMPLE_PHOTO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%231C4735'/%3E%3Ccircle cx='100' cy='70' r='30' fill='%232D6A4F'/%3E%3Cellipse cx='100' cy='140' rx='50' ry='30' fill='%232D6A4F'/%3E%3C/svg%3E";

export function SamplePreviewToggle() {
  const { showSamplePreview, setShowSamplePreview, format, setRawImageUrl, setCroppedImageUrl, reset } = useGeneratorStore();

  const handleToggle = useCallback(() => {
    if (!showSamplePreview) {
      setRawImageUrl(SAMPLE_PHOTO);
      setCroppedImageUrl(SAMPLE_PHOTO);
      setShowSamplePreview(true);
    } else {
      setShowSamplePreview(false);
      reset();
    }
  }, [showSamplePreview, setRawImageUrl, setCroppedImageUrl, setShowSamplePreview, reset]);

  if (format !== "frame") return null;

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      className={cn(
        "flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-all",
        showSamplePreview
          ? "border-hh-yellow bg-hh-yellow/20 text-hh-yellow"
          : "border-hh-cream/30 text-hh-cream/70 hover:border-hh-cream/60"
      )}
    >
      {showSamplePreview ? "Remove sample" : "Try with sample"}
    </motion.button>
  );
}
