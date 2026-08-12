"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, ImageOff } from "lucide-react";
import { useGeneratorStore } from "@/lib/store";
import { normalizeImageFile, HeicConversionError, InvalidFileError, FileTooLargeError } from "@/lib/image/heic";
import { getCroppedImg } from "@/lib/image/cropToDataUrl";
import { cn } from "@/lib/utils";
import NextImage from "next/image";

function createImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Failed to load image"));
    image.src = src;
  });
}

async function autoCrop(imageSrc: string): Promise<string> {
  const img = await createImage(imageSrc);
  const size = Math.min(img.width, img.height);
  const cropPixels = {
    x: (img.width - size) / 2,
    y: (img.height - size) / 2,
    width: size,
    height: size,
  };
  return getCroppedImg(imageSrc, cropPixels);
}

export function UploadZone() {
  const { rawImageUrl, setRawImage, setRawImageUrl, setCroppedImageUrl, setCropSettings, reset } = useGeneratorStore();
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processFile = useCallback(
    async (file: File) => {
      setError(null);
      setIsLoading(true);
      try {
        const normalized = await normalizeImageFile(file);
        setRawImage(normalized);

        const objectUrl = URL.createObjectURL(normalized);
        setRawImageUrl(objectUrl);

        const cropped = await autoCrop(objectUrl);
        setCroppedImageUrl(cropped);

        setCropSettings({
          crop: { x: 0, y: 0 },
          zoom: 1,
          aspect: 1,
        });
      } catch (err) {
        if (err instanceof HeicConversionError || err instanceof InvalidFileError || err instanceof FileTooLargeError) {
          setError(err.message);
        } else {
          setError("Something went wrong reading this photo. Please try another file.");
        }
      } finally {
        setIsLoading(false);
      }
    },
    [setRawImage, setRawImageUrl, setCroppedImageUrl, setCropSettings]
  );

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      processFile(files[0]);
    },
    [processFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      handleFiles(e.target.files);
      e.currentTarget.value = "";
    },
    [handleFiles]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
      handleFiles(e.dataTransfer.files);
    },
    [handleFiles]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  if (rawImageUrl) {
    return (
      <div className="flex items-center justify-between rounded-xl border border-hh-green-300/30 bg-hh-green-900/40 p-4">
        <div className="flex items-center gap-3">
          {rawImageUrl ? (
            <NextImage src={rawImageUrl} alt="Uploaded preview" width={48} height={48} className="h-12 w-12 rounded-lg object-cover" />
          ) : (
            <div className="h-12 w-12 rounded-lg bg-hh-green-500/40" />
          )}
          <span className="font-mono text-sm font-medium text-hh-cream/90">Photo uploaded</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRawImageUrl(null);
              setCroppedImageUrl(null);
              reset();
            }}
            className="flex items-center gap-2 rounded-full border border-hh-cream/30 px-4 py-3 font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/80 transition-colors hover:border-hh-yellow hover:text-hh-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
          >
            <ImageOff className="h-4 w-4" />
            Change photo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <motion.div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        animate={{
          scale: isDragging ? 1.02 : 1,
          borderColor: isDragging ? "#F4D35E" : "rgba(245, 239, 223, 0.4)",
        }}
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={cn(
          "relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed px-6 py-10 transition-colors",
          isDragging ? "border-hh-yellow bg-hh-green-800/40" : "border-hh-cream/40 bg-hh-green-900/30"
        )}
      >
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
          onChange={handleChange}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
        {isLoading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-hh-yellow border-t-transparent" />
            <p className="font-mono text-sm font-medium text-hh-cream/80">Reading your photo…</p>
          </div>
        ) : (
          <>
            <UploadCloud className="h-10 w-10 text-hh-cream/60" />
            <div className="text-center">
              <p className="font-mono text-sm font-bold uppercase tracking-wider text-hh-cream/90">
                Drop a photo here
              </p>
              <p className="mt-1 font-mono text-xs text-hh-cream/60">
                JPG, PNG, WebP, or HEIC — auto-cropped
              </p>
            </div>
          </>
        )}
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-4 rounded-xl border border-red-500/60 bg-red-500/10 p-4"
          >
            <p className="font-mono text-sm font-medium text-red-200">{error}</p>
            <button
              type="button"
              onClick={() => setError(null)}
              className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-red-300 underline decoration-red-400 underline-offset-4 hover:text-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
            >
              Try again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
