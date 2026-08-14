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
import { Sparkles, ArrowRight, ShieldCheck, Zap } from "lucide-react";

const CropStage = dynamic(
  () => import("@/components/generator/CropStage").then((mod) => mod.CropStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] items-center justify-center rounded-2xl bg-white/5 backdrop-blur-xl md:h-[420px]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-hh-yellow border-t-transparent" />
      </div>
    ),
  }
);

export default function Home() {
  const format = useGeneratorStore((state) => state.format);
  const rawImageUrl = useGeneratorStore((state) => state.rawImageUrl);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#041612] text-white">
      {/* Dynamic Background Atmosphere */}
      <HeroIllustration />
      <AnimatedBackground />
      <CursorGlow />
      <GrainOverlay />

      {/* Glassmorphic Sticky Header Bar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#041612]/80 px-4 py-3.5 backdrop-blur-2xl sm:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2.5 font-mono text-sm font-black tracking-widest text-hh-yellow"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-hh-yellow/30 bg-hh-yellow/10">
              <Zap className="h-4 w-4 text-hh-yellow" />
            </div>
            <span>HH GOA 2026 STUDIO</span>
          </motion.div>

          <div className="flex items-center gap-4">
            <a
              href="https://hhgoa.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden font-mono text-xs font-semibold tracking-wider text-white/70 hover:text-hh-yellow transition sm:inline-block"
            >
              hhgoa.com ↗
            </a>
            <a
              href="https://hacker-house-goa-2026.devfolio.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-hh-pink px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-stamp hover:bg-hh-pink-dark transition"
            >
              Devfolio Apply
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Showcase Header Section */}
      <section className="relative px-4 py-10 sm:px-8 lg:py-14">
        <div className="mx-auto max-w-6xl">
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.6)] backdrop-blur-2xl sm:p-10 lg:p-12">
            
            {/* Ambient Background Glow inside Card */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-hh-yellow/10 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-hh-pink/10 blur-3xl" />

            {/* Top Status Pill & Date Header */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.25em] text-hh-yellow">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-hh-yellow opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-hh-yellow" />
                </span>
                <span>GOA, INDIA · 28–31 OCT 2026</span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-white/60">
                <ShieldCheck className="h-3.5 w-3.5 text-hh-yellow" />
                <span>Official #FrameInGoa Generator</span>
              </div>
            </div>

            {/* Main Display Headline Grid */}
            <div className="relative z-10 mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <h1 className="font-display font-black uppercase leading-[0.82] tracking-tight text-white text-[clamp(3.2rem,11vw,7.2rem)]">
                    HACKER HOUSE
                  </h1>
                  <div className="mt-2 flex items-center gap-4">
                    <h2 className="font-display font-black uppercase leading-[0.82] tracking-tight text-hh-yellow text-[clamp(3.2rem,11vw,7.2rem)]">
                      GOA 2026
                    </h2>
                    <div className="-rotate-12 transform">
                      <GoaStamp className="scale-110 sm:scale-125" />
                    </div>
                  </div>
                </motion.div>

                <p className="mt-6 max-w-xl font-mono text-sm leading-relaxed text-white/80 sm:text-base">
                  <strong className="text-hh-yellow">Less Noise. More Signal.</strong> Design your custom 3D Builder Pass or PFP Overlay for Hacker House Goa 2026.
                </p>
              </div>

              {/* Right Feature Highlight Box */}
              <div className="rounded-2xl border border-white/10 bg-black/40 p-5 shadow-xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-hh-yellow">
                    Your Pass to Paradise
                  </span>
                  <Sparkles className="h-4 w-4 text-hh-yellow" />
                </div>
                <p className="mt-2.5 font-mono text-xs leading-relaxed text-white/70">
                  Generate your official builder badge or squad overlay in seconds. Pure client-side Canvas rendering.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-hh-yellow/15 border border-hh-yellow/40 px-3 py-1 font-mono text-[10px] font-bold uppercase text-hh-yellow">
                    500 Elite Builders
                  </span>
                  <span className="rounded-full bg-white/5 border border-white/20 px-3 py-1 font-mono text-[10px] font-bold uppercase text-white/80">
                    #FrameInGoa
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Studio Section (2-Column Grid) */}
      <section id="generator" className="relative px-4 py-6 sm:px-8 lg:py-10">
        <div className="mx-auto max-w-6xl">
          <ErrorBoundary>
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              
              {/* Left Column: Form Controls */}
              <div className="space-y-6">
                <FormatToggle />
                <StepIndicator />
                <UploadZone />

                {rawImageUrl && <CropStage />}

                {format === "frame" ? (
                  <>
                    <FrameCustomizer />
                    <SamplePreviewToggle />
                    <XPreviewMockup />
                  </>
                ) : (
                  <>
                    <BuilderForm />
                    <CardThemeSelector />
                  </>
                )}
              </div>

              {/* Right Column: ALWAYS Live 3D Preview */}
              <div className="lg:sticky lg:top-20 space-y-6">
                {format === "card" ? <CardPreview /> : <FramePreview />}
              </div>

            </div>
          </ErrorBoundary>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-[#020d0a] px-4 py-10 sm:px-8">
        <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-white/50 text-center sm:text-left">
          <div>
            <p className="text-white/80 font-bold">HACKER HOUSE GOA 2026</p>
            <p className="mt-1">Less Noise. More Signal. · Goa, India</p>
          </div>
          <div>
            <p>2:47 PM Studio</p>
            <p className="mt-1">
              Built for{" "}
              <a href="https://hhgoa.com" target="_blank" rel="noopener noreferrer" className="text-hh-yellow underline">
                HH Goa Open Trials #FrameInGoa
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
