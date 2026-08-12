"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Share2, Check, Loader2 } from "lucide-react";
import { useGeneratorStore } from "@/lib/store";
import { canvasToBlob, downloadBlob } from "@/lib/canvas/exportCanvas";
import { cn } from "@/lib/utils";

interface ExportActionsProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  filenamePrefix: string;
}

export function ExportActions({ canvasRef, filenamePrefix }: ExportActionsProps) {
  const { format, builderDetails } = useGeneratorStore();
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSharing, setIsSharing] = useState(false);
  const [shareError, setShareError] = useState<string | null>(null);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const getCaption = useCallback(() => {
    if (format === "frame") {
      return "Just made my HH Goa 2026 PFP frame 🌴 See you on the beach, builders. #FrameInGoa";
    }
    const title = builderDetails.title || "Builder";
    return `My HH Goa 2026 Builder ID is ready — ${title} incoming. #FrameInGoa`;
  }, [format, builderDetails.title]);

  const handleDownload = useCallback(async () => {
    if (!canvasRef.current) return;
    setIsDownloading(true);
    setDownloadSuccess(false);
    try {
      const blob = await canvasToBlob(canvasRef.current);
      downloadBlob(blob, `${filenamePrefix}-${Date.now()}.png`);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 2000);
      if (navigator.vibrate) navigator.vibrate(10);
    } catch {
      console.error("Download failed");
    } finally {
      setIsDownloading(false);
    }
  }, [canvasRef, filenamePrefix]);

  const handleShare = useCallback(async () => {
    if (!canvasRef.current) return;
    setIsSharing(true);
    setShareError(null);
    const caption = getCaption();

    try {
      const blob = await canvasToBlob(canvasRef.current);
      const formData = new FormData();
      formData.append("file", blob);

      const res = await fetch("/api/upload-share", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Upload failed");
      }

      const { url } = await res.json();
      const sharePageUrl = `${window.location.origin}/s?img=${encodeURIComponent(url)}&caption=${encodeURIComponent(caption)}`;
      const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}&url=${encodeURIComponent(sharePageUrl)}`;
      window.open(tweetUrl, "_blank", "noopener,noreferrer");
      if (navigator.vibrate) navigator.vibrate(10);
    } catch {
      setShareError("Upload failed — please download and share manually.");
      const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(caption)}`;
      window.open(tweetUrl, "_blank", "noopener,noreferrer");
      if (navigator.vibrate) navigator.vibrate(10);
    } finally {
      setIsSharing(false);
    }
  }, [canvasRef, getCaption]);

  return (
    <div className="w-full space-y-3">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          onClick={handleDownload}
          disabled={isDownloading}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-xl bg-hh-yellow px-6 py-4 font-mono text-sm font-bold uppercase tracking-wider text-hh-green-900 shadow-stamp transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,0.25)] disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-green-900 focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900",
          )}
        >
          {isDownloading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : downloadSuccess ? (
            <Check className="h-4 w-4" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          <span>{downloadSuccess ? "Saved!" : "Download"}</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          disabled={isSharing}
          className={cn(
            "flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-hh-pink bg-transparent px-6 py-4 font-mono text-sm font-bold uppercase tracking-wider text-hh-pink shadow-stamp transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,0.25)] disabled:opacity-70 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-pink focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900",
          )}
        >
          {isSharing ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Share2 className="h-4 w-4" />
          )}
          <span>{isSharing ? "Uploading…" : "Share to X"}</span>
        </button>
      </div>

      <AnimatePresence>
        {shareError && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="rounded-xl border border-red-500/60 bg-red-500/10 p-4"
          >
            <p className="font-mono text-xs text-red-200">{shareError}</p>
            <p className="mt-1 font-mono text-[10px] text-red-300/80">
              Just download and post it manually.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
