"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { HeroIllustration } from "@/components/brand/HeroIllustration";
import { GoaStamp } from "@/components/brand/GoaStamp";
import { GrainOverlay } from "@/components/GrainOverlay";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { CursorGlow } from "@/components/CursorGlow";
import { FormatToggle } from "@/components/generator/FormatToggle";
import { UploadZone } from "@/components/generator/UploadZone";
import { FramePreview } from "@/components/generator/FramePreview";
import { BuilderForm } from "@/components/generator/BuilderForm";
import { CardPreview } from "@/components/generator/CardPreview";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { StepIndicator } from "@/components/generator/StepIndicator";
import { FrameCustomizer } from "@/components/generator/FrameCustomizer";
import { CardThemeSelector } from "@/components/generator/CardThemeSelector";
import { SamplePreviewToggle } from "@/components/generator/SamplePreviewToggle";
import { XPreviewMockup } from "@/components/generator/XPreviewMockup";
import { useGeneratorStore } from "@/lib/store";

const CropStage = dynamic(() => import("@/components/generator/CropStage").then((mod) => mod.CropStage), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] items-center justify-center rounded-2xl bg-hh-green-900/40 md:h-[420px]">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-hh-yellow border-t-transparent" />
    </div>
  ),
});

export default function Home() {
  const format = useGeneratorStore((state) => state.format);
  const rawImageUrl = useGeneratorStore((state) => state.rawImageUrl);
  const croppedImageUrl = useGeneratorStore((state) => state.croppedImageUrl);

  return (
    <div className="relative min-h-screen overflow-hidden bg-grid-pattern" style={{ background: "linear-gradient(to bottom, #12332A 0%, #0D2820 40%, #1C4735 70%, #F4D35E 100%)" }}>
      <div className="fixed inset-0 -z-30">
        <HeroIllustration />
      </div>
      <AnimatedBackground />
      <CursorGlow />
      <GrainOverlay />

      <div className="fixed inset-0 -z-20 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-hh-yellow/10 blur-3xl animate-pulse-glow" />
        <div className="absolute top-1/3 -left-40 h-80 w-80 rounded-full bg-hh-pink/8 blur-3xl animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="absolute bottom-20 right-1/4 h-72 w-72 rounded-full bg-hh-yellow/8 blur-3xl animate-pulse-glow" style={{ animationDelay: "3s" }} />
        <div className="absolute top-1/2 left-1/3 h-64 w-64 rounded-full bg-hh-green-300/8 blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <nav className="sticky top-0 z-50 flex items-center justify-between border-b border-hh-yellow/20 bg-hh-green-900/80 px-6 py-4 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="font-mono text-sm font-bold tracking-widest text-hh-yellow"
        >
          HH GOA STUDIO
        </motion.div>
        <div className="flex items-center gap-6">
          <a
            href="https://hhgoa.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-block font-mono text-sm font-medium tracking-wide text-hh-cream/80 hover:text-hh-yellow transition-colors"
          >
            hhgoa.com
          </a>
          <motion.a
            href="#generator"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="rounded-full bg-hh-yellow px-5 py-3 font-mono text-sm font-bold tracking-wide text-hh-green-900 shadow-stamp hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,0.25)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-green-900 focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
          >
            Get Started
          </motion.a>
        </div>
      </nav>

      <section className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-6 py-20">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <div className="relative mb-6 inline-block">
            <motion.div
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-hh-yellow/30 bg-hh-yellow/10 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-hh-yellow"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-hh-yellow opacity-75 animate-ping" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-hh-yellow" />
              </span>
              2:47 pm Studio
            </motion.div>

            <motion.h1
              className="font-display font-black leading-[0.85] tracking-tighter text-hh-yellow"
              style={{ fontSize: "clamp(2.5rem, 10vw, 7rem)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              HACKER HOUSE
            </motion.h1>
            <motion.h1
              className="font-display font-black leading-[0.85] tracking-tighter text-hh-yellow"
              style={{ fontSize: "clamp(2.5rem, 10vw, 7rem)" }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              GOA
            </motion.h1>

            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-12"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: -12 }}
              transition={{ duration: 0.5, delay: 0.6, type: "spring" }}
            >
              <GoaStamp className="scale-125 md:scale-150" />
            </motion.div>
          </div>

          <motion.p
            className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-hh-cream/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            Goa, India · 28–31 Oct 2026
          </motion.p>

          <motion.p
            className="mt-4 max-w-xl mx-auto font-mono text-sm leading-relaxed text-hh-cream/80"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
          >
            Less Noise. More Signal. Upload a photo, get your Builder ID or PFP frame in seconds.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <motion.a
              href="#generator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto rounded-lg bg-hh-yellow px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider text-hh-green-900 shadow-stamp hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,0.25)] transition-all"
            >
              Make my PFP Frame
            </motion.a>
            <motion.a
              href="#generator"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto rounded-lg bg-hh-cream px-8 py-4 font-mono text-sm font-bold uppercase tracking-wider text-hh-green-900 shadow-stamp hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_rgba(0,0,0,0.25)] transition-all"
            >
              Make my Builder ID
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section
        id="generator"
        className="relative border-t border-hh-yellow/20 bg-hh-green-900/40 backdrop-blur-sm px-6 py-20"
      >
        <div className="mx-auto max-w-2xl">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-hh-cream/60">
              Build yours
            </p>
          </motion.div>

          <ErrorBoundary>
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex flex-col items-center gap-4">
                <FormatToggle />
                <StepIndicator />
              </div>

              <UploadZone />

              {rawImageUrl && <CropStage />}

              {format === "frame" ? (
                <>
                  <FrameCustomizer />
                  <FramePreview />
                  <SamplePreviewToggle />
                  <XPreviewMockup />
                </>
              ) : (
                <>
                  <BuilderForm />
                  <CardThemeSelector />
                  <CardPreview />
                </>
              )}

              {!rawImageUrl && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-hh-cream/30 bg-hh-green-900/30 px-6 py-16 text-center"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-12 w-12 text-hh-cream/40"
                    aria-hidden="true"
                  >
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
                    <path d="M12 13v8" />
                    <path d="m8 17 4-4 4 4" />
                  </svg>
                  <p className="font-mono text-sm font-medium text-hh-cream/60">
                    Upload a photo above to see your {format === "card" ? "Builder ID" : "frame"} appear here
                  </p>
                </motion.div>
              )}

              {rawImageUrl && !croppedImageUrl && (
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-hh-cream/20 bg-hh-green-900/20 px-6 py-12 text-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-hh-yellow border-t-transparent" />
                  <p className="font-mono text-sm font-medium text-hh-cream/60">
                    Preparing your photo…
                  </p>
                </div>
              )}
            </motion.div>
          </ErrorBoundary>
        </div>
      </section>

      <footer className="relative border-t border-hh-yellow/20 bg-hh-green-900/40 backdrop-blur-sm px-6 py-8 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium tracking-wide text-hh-cream/50">
            Built for{" "}
            <a
              href="https://hhgoa.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-hh-yellow underline decoration-hh-yellow/30 underline-offset-4 hover:text-hh-yellow"
            >
              HH Goa 2026
            </a>
          </p>
          <p className="mt-2 font-mono text-xs text-hh-cream/30">
            2:47 pm Studio
          </p>
        </div>
      </footer>
    </div>
  );
}
