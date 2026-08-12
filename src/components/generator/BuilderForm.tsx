"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { Dices } from "lucide-react";
import { useGeneratorStore } from "@/lib/store";
import { pickRandomTitle } from "@/lib/builderTitles";

export function BuilderForm() {
  const { format, builderDetails, setBuilderDetails } = useGeneratorStore();

  const updateName = useCallback(
    (value: string) => {
      const trimmed = value.slice(0, 28);
      setBuilderDetails({ name: trimmed });
    },
    [setBuilderDetails]
  );

  const updateRole = useCallback(
    (value: string) => {
      const trimmed = value.slice(0, 24);
      setBuilderDetails({ role: trimmed });
    },
    [setBuilderDetails]
  );

  const updateHandle = useCallback(
    (value: string) => {
      const stripped = value.replace(/^@/, "").slice(0, 20);
      setBuilderDetails({ handle: stripped });
    },
    [setBuilderDetails]
  );

  const cycleTitle = useCallback(() => {
    const next = pickRandomTitle(builderDetails.title);
    setBuilderDetails({ title: next });
    if (navigator.vibrate) navigator.vibrate(10);
  }, [setBuilderDetails, builderDetails.title]);

  if (format !== "card") return null;

  return (
    <div className="w-full space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
            Name <span className="text-hh-pink">*</span>
          </label>
          <input
            type="text"
            value={builderDetails.name}
            onChange={(e) => updateName(e.target.value)}
            placeholder="Your name"
            maxLength={28}
            className="w-full rounded-xl border border-hh-cream/30 bg-hh-green-900/60 px-4 py-4 font-mono text-base text-hh-cream placeholder:text-hh-cream/40 outline-none transition-colors focus:border-hh-yellow focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
          />
          <p className="font-mono text-[10px] text-hh-cream/40">
            {builderDetails.name.length}/28
          </p>
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
            Stack / Role
          </label>
          <input
            type="text"
            value={builderDetails.role}
            onChange={(e) => updateRole(e.target.value)}
            placeholder="e.g. Frontend Engineer, Solidity, Design"
            maxLength={24}
            className="w-full rounded-xl border border-hh-cream/30 bg-hh-green-900/60 px-4 py-4 font-mono text-base text-hh-cream placeholder:text-hh-cream/40 outline-none transition-colors focus:border-hh-yellow focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
          />
          <p className="font-mono text-[10px] text-hh-cream/40">
            {builderDetails.role.length}/24
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
          X Handle
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-x-1/2 font-mono text-base text-hh-cream/50">
            @
          </span>
          <input
            type="text"
            value={builderDetails.handle}
            onChange={(e) => updateHandle(e.target.value)}
            placeholder="yourname"
            maxLength={20}
            className="w-full rounded-xl border border-hh-cream/30 bg-hh-green-900/60 pl-10 pr-4 py-4 font-mono text-base text-hh-cream placeholder:text-hh-cream/40 outline-none transition-colors focus:border-hh-yellow focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
          />
        </div>
        <p className="font-mono text-[10px] text-hh-cream/40">
          {builderDetails.handle.length}/20
        </p>
      </div>

      <div className="space-y-1.5">
        <label className="font-mono text-xs font-bold uppercase tracking-wider text-hh-cream/70">
          Builder Title
        </label>
        <div className="flex items-center gap-3">
          <div className="flex-1 rounded-xl border border-hh-pink/40 bg-hh-pink/10 px-4 py-4">
            <p className="font-mono text-base font-bold text-hh-cream">
              {builderDetails.title}
            </p>
          </div>
          <motion.button
            type="button"
            onClick={cycleTitle}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 rounded-full border border-hh-cream/30 bg-hh-green-900/60 px-5 py-4 font-mono text-xs font-bold uppercase tracking-wider text-hh-cream transition-colors hover:border-hh-yellow hover:text-hh-yellow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hh-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-hh-green-900"
          >
            <Dices className="h-4 w-4" />
            <span className="hidden sm:inline">Generate my title</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
