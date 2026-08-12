"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Cropper from "react-easy-crop";
import { ZoomIn } from "lucide-react";
import { useGeneratorStore } from "@/lib/store";
import { getCroppedImg } from "@/lib/image/cropToDataUrl";
import { cn } from "@/lib/utils";
import Image from "next/image";

const ASPECT_BY_FORMAT = {
  frame: 1,
  card: 1,
};

export function CropStage() {
  const { rawImageUrl, croppedImageUrl, format, setCroppedImageUrl } =
    useGeneratorStore();
  const [isCropping, setIsCropping] = useState(true);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [completedCrop, setCompletedCrop] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const aspect = ASPECT_BY_FORMAT[format];

  const onCropChange = useCallback(
    (newCrop: { x: number; y: number }) => setCrop(newCrop),
    []
  );

  const onZoomChange = useCallback((newZoom: number) => setZoom(newZoom), []);

  const onCropComplete = useCallback(
    (_: { x: number; y: number }, croppedAreaPixels: { x: number; y: number; width: number; height: number }) => {
      setCompletedCrop(croppedAreaPixels);
    },
    []
  );

  const handleUseCrop = useCallback(async () => {
    if (!rawImageUrl || !completedCrop || isConfirming) return;
    setIsConfirming(true);
    setError(null);
    try {
      const dataUrl = await getCroppedImg(rawImageUrl, completedCrop);
      setCroppedImageUrl(dataUrl);
      setIsCropping(false);
    } catch {
      setError("Something went wrong cropping this photo. Please try again.");
    } finally {
      setIsConfirming(false);
    }
  }, [rawImageUrl, completedCrop, setCroppedImageUrl, isConfirming]);

  const handleRecrop = useCallback(() => {
    setIsCropping(true);
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setCompletedCrop(null);
    setError(null);
  }, []);

  if (!rawImageUrl) return null;

  if (croppedImageUrl && !isCropping) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-hh-green-300/30 bg-hh-green-900/40 p-4">
        <div className="flex items-center gap-3">
          {croppedImageUrl ? (
            <Image src={croppedImageUrl} alt="Cropped preview" width={48} height={48} className={cn("object-cover", format === "frame" ? "rounded-full" : "rounded-lg")} />
          ) : (
            <div className={cn("h-12 w-12 bg-hh-green-500/40", format === "frame" ? "rounded-full" : "rounded-lg")} />
          )}
          <span className="font-mono text-sm font-medium text-hh-cream/90">
            Crop saved
          </span>
        </div>
        <button
          type="button"
          onClick={handleRecrop}
          className="rounded-full border border-hh-cream/30 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/80 transition-colors hover:border-hh-yellow hover:text-hh-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
        >
          Re-crop
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      <div className="relative h-[360px] overflow-hidden rounded-2xl bg-hh-green-900 md:h-[420px]">
        <Cropper
          image={rawImageUrl}
          crop={crop}
          zoom={zoom}
          aspect={aspect}
          cropShape={format === "frame" ? "round" : "rect"}
          showGrid={false}
          onCropChange={onCropChange}
          onZoomChange={onZoomChange}
          onCropComplete={onCropComplete}
        />
      </div>

      <div className="flex items-center gap-4">
        <ZoomIn className="h-5 w-5 shrink-0 text-hh-cream/70" />
        <input
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(e) => onZoomChange(Number(e.target.value))}
          className="h-2 w-full appearance-none rounded-full accent-[#F4D35E]"
          style={{
            background: `linear-gradient(to right, #F4D35E 0%, #F4D35E ${((zoom - 1) / 2) * 100}%, #1C4735 ${((zoom - 1) / 2) * 100}%, #1C4735 100%)`,
          }}
        />
      </div>

      {error && (
        <div className="rounded-xl border border-red-500/60 bg-red-500/10 p-4">
          <p className="font-mono text-sm text-red-200">{error}</p>
          <button
            type="button"
            onClick={() => setError(null)}
            className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-red-300 underline decoration-red-400 underline-offset-4 hover:text-red-100"
          >
            Try again
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={handleUseCrop}
        disabled={isConfirming}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-hh-yellow px-6 py-4 font-mono text-sm font-bold uppercase tracking-wider text-hh-green-900 shadow-stamp transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,0.25)] disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-green-900 focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
      >
        {isConfirming ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="h-4 w-4 rounded-full border-2 border-hh-green-900 border-t-transparent"
          />
        ) : null}
        <span>{isConfirming ? "Processing…" : "Use this crop"}</span>
      </button>
    </div>
  );
}
