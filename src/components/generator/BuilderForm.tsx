"use client";

import { useCallback } from "react";
import { motion } from "framer-motion";
import { Dices, Sparkles } from "lucide-react";
import { useGeneratorStore } from "@/lib/store";
import { pickRandomTitle } from "@/lib/builderTitles";

const MOTTOS = [
  "Less Noise. More Signal.",
  "Shipping in Paradise.",
  "Code by the Beach.",
  "Built at HH Goa 2026.",
];

export function BuilderForm() {
  const { format, mode, builderDetails, setBuilderDetails } = useGeneratorStore();

  const updateName = useCallback(
    (value: string) => {
      setBuilderDetails({ name: value.slice(0, 28) });
    },
    [setBuilderDetails]
  );

  const updateRole = useCallback(
    (value: string) => {
      setBuilderDetails({ role: value.slice(0, 24) });
    },
    [setBuilderDetails]
  );

  const updateHandle = useCallback(
    (value: string) => {
      setBuilderDetails({ handle: value.replace(/^@/, "").slice(0, 20) });
    },
    [setBuilderDetails]
  );

  const updateMotto = useCallback(
    (motto: string) => {
      setBuilderDetails({ motto });
    },
    [setBuilderDetails]
  );

  const updateTeammateName = useCallback(
    (value: string) => {
      setBuilderDetails({ teammateName: value.slice(0, 24) });
    },
    [setBuilderDetails]
  );

  const updateTeammateRole = useCallback(
    (value: string) => {
      setBuilderDetails({ teammateRole: value.slice(0, 24) });
    },
    [setBuilderDetails]
  );

  const cycleTitle = useCallback(() => {
    const next = pickRandomTitle(builderDetails.title);
    setBuilderDetails({ title: next });
    if (typeof window !== "undefined" && navigator.vibrate) navigator.vibrate(10);
  }, [setBuilderDetails, builderDetails.title]);

  if (format !== "card") return null;

  return (
    <div className="w-full space-y-4 rounded-2xl border border-white/10 bg-[#052f2c]/90 p-4 shadow-xl backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-hh-yellow">
            Step 2 · Details
          </p>
          <h3 className="font-mono text-base font-black uppercase text-white sm:text-lg">
            {mode === "squad" ? "Squad Pass Details" : "Builder Details"}
          </h3>
        </div>
        <Sparkles className="h-5 w-5 text-hh-yellow" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
            Name <span className="text-hh-pink">*</span>
          </label>
          <input
            type="text"
            value={builderDetails.name}
            onChange={(e) => updateName(e.target.value)}
            placeholder="Your name"
            maxLength={28}
            className="w-full rounded-xl border border-white/10 bg-[#07453f] px-4 py-3 font-mono text-sm text-white placeholder:text-white/35 outline-none transition focus:border-hh-yellow focus:ring-2 focus:ring-hh-yellow/20"
          />
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
            Stack / Role
          </label>
          <input
            type="text"
            value={builderDetails.role}
            onChange={(e) => updateRole(e.target.value)}
            placeholder="Frontend, Solidity, Design..."
            maxLength={24}
            className="w-full rounded-xl border border-white/10 bg-[#07453f] px-4 py-3 font-mono text-sm text-white placeholder:text-white/35 outline-none transition focus:border-hh-yellow focus:ring-2 focus:ring-hh-yellow/20"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
            X Handle
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-sm text-white/40">
              @
            </span>
            <input
              type="text"
              value={builderDetails.handle}
              onChange={(e) => updateHandle(e.target.value)}
              placeholder="yourhandle"
              maxLength={20}
              className="w-full rounded-xl border border-white/10 bg-[#07453f] py-3 pl-8 pr-4 font-mono text-sm text-white placeholder:text-white/35 outline-none transition focus:border-hh-yellow focus:ring-2 focus:ring-hh-yellow/20"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
            Generated Title
          </label>
          <div className="flex items-center gap-2">
            <div className="flex-1 truncate rounded-xl border border-hh-yellow/40 bg-hh-yellow/10 px-3 py-3 font-mono text-xs font-bold uppercase text-hh-yellow">
              {builderDetails.title}
            </div>
            <motion.button
              type="button"
              onClick={cycleTitle}
              whileTap={{ scale: 0.95 }}
              title="Generate new title"
              className="flex shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 p-3 text-white transition hover:border-hh-yellow hover:text-hh-yellow"
            >
              <Dices className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>

      {mode === "squad" ? (
        <div className="space-y-3 rounded-xl border border-hh-pink/30 bg-hh-pink/10 p-3">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-hh-pink">
            👥 Teammate Info (Squad Mode)
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={builderDetails.teammateName || ""}
              onChange={(e) => updateTeammateName(e.target.value)}
              placeholder="Teammate Name"
              className="w-full rounded-lg border border-white/15 bg-[#07453f] px-3 py-2 font-mono text-xs text-white placeholder:text-white/40 outline-none"
            />
            <input
              type="text"
              value={builderDetails.teammateRole || ""}
              onChange={(e) => updateTeammateRole(e.target.value)}
              placeholder="Teammate Role"
              className="w-full rounded-lg border border-white/15 bg-[#07453f] px-3 py-2 font-mono text-xs text-white placeholder:text-white/40 outline-none"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <label className="font-mono text-xs font-bold uppercase tracking-wider text-white/70">
            Builder Mantra / Motto
          </label>
          <div className="flex flex-wrap gap-2">
            {MOTTOS.map((motto) => (
              <button
                key={motto}
                type="button"
                onClick={() => updateMotto(motto)}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition ${
                  builderDetails.motto === motto
                    ? "border-hh-yellow bg-hh-yellow text-hh-green-900 font-bold"
                    : "border-white/20 bg-white/5 text-white/70 hover:border-white/40"
                }`}
              >
                "{motto}"
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
