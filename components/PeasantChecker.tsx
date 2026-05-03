"use client";

import { useCallback, useId, useState } from "react";
import { consultPeasant } from "@/lib/peasantGenerator";
import { formatResultForCopy } from "@/lib/formatResultForCopy";
import type { ConsultOutcome } from "@/types/peasant";
import { ExampleChips } from "@/components/ExampleChips";
import { ResultCard } from "@/components/ResultCard";

const EXAMPLES = [
  "Air fryer",
  "Bitcoin",
  "TikTok",
  "Wi‑Fi",
  "Email",
  "PowerPoint",
  "Uber Eats",
  "Dishwasher",
  "AirPods",
  "Algorithm",
] as const;

export function PeasantChecker() {
  const fieldId = useId();
  const [draft, setDraft] = useState("");
  const [outcome, setOutcome] = useState<ConsultOutcome | null>(null);
  const [hint, setHint] = useState<string | null>(null);
  const [copyNotice, setCopyNotice] = useState<string | null>(null);

  const runConsult = useCallback(() => {
    setCopyNotice(null);
    const res = consultPeasant(draft);
    if (res.status === "empty") {
      setOutcome(null);
      setHint("Give the peasant something to gnaw on—Wi‑Fi, taxes, TikTok lore…");
      return;
    }
    setHint(null);
    setOutcome(res);
  }, [draft]);

  const reset = () => {
    setDraft("");
    setOutcome(null);
    setHint(null);
    setCopyNotice(null);
  };

  async function handleCopy() {
    if (!outcome || outcome.status !== "ok") return;
    const blob = formatResultForCopy(outcome.result);
    try {
      await navigator.clipboard.writeText(blob);
      setCopyNotice("Copied to clipboard!");
    } catch {
      setCopyNotice("Couldn't copy automatically—highlight the card instead?");
    }
  }

  async function handleShare() {
    if (!outcome || outcome.status !== "ok") return;
    const text = formatResultForCopy(outcome.result);
    if (navigator.share) {
      try {
        await navigator.share({ title: "WouldAPeasant.com", text });
        setCopyNotice("Shared!");
      } catch {
        handleCopy();
      }
    } else {
      handleCopy();
    }
  }

  const showOutcome = outcome && outcome.status !== "empty";

  return (
    <section
      id="checker"
      className="rounded-3xl border border-amber-950/15 bg-white/70 p-5 shadow-lg ring-1 ring-amber-950/10 backdrop-blur-sm sm:p-8"
    >
      <div className="space-y-3">
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-zinc-800"
        >
          Type a modern thing
        </label>
        <input
          id={fieldId}
          type="text"
          value={draft}
          maxLength={120}
          autoComplete="off"
          placeholder="Try: air fryer, Bitcoin, TikTok, Wi‑Fi…"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              runConsult();
            }
          }}
          className="w-full rounded-2xl border border-amber-900/20 bg-white px-4 py-3 text-base text-zinc-900 shadow-inner outline-none ring-2 ring-transparent transition focus:border-amber-800/35 focus:ring-amber-600/35"
        />
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={runConsult}
            className="inline-flex flex-1 min-w-[12rem] items-center justify-center rounded-2xl bg-amber-900 px-5 py-3 text-center text-base font-semibold text-amber-50 shadow-md transition hover:bg-amber-800"
          >
            Consult the peasant
          </button>
        </div>
        {hint && (
          <p className="text-sm font-medium text-amber-900" role="status">
            {hint}
          </p>
        )}
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
          Things to test on the village
        </p>
        <div className="mt-3">
          <ExampleChips
            examples={EXAMPLES}
            onPick={(v) => {
              setDraft(v);
              setHint(null);
            }}
          />
        </div>
      </div>

      <div className="mt-8 space-y-4" aria-live="polite">
        {showOutcome && (
          <>
            <ResultCard outcome={outcome} />
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-2xl border border-amber-900/30 bg-white px-4 py-2 text-sm font-semibold text-amber-950 shadow-sm hover:bg-amber-50"
              >
                Copy result
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="rounded-2xl border border-amber-900/30 bg-white px-4 py-2 text-sm font-semibold text-amber-950 shadow-sm hover:bg-amber-50"
              >
                Share
              </button>
              <button
                type="button"
                onClick={reset}
                className="rounded-2xl border border-transparent px-4 py-2 text-sm font-semibold text-zinc-700 underline-offset-4 hover:underline"
              >
                Try another
              </button>
            </div>
            {copyNotice && (
              <p className="text-sm text-emerald-800" role="status">
                {copyNotice}
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
