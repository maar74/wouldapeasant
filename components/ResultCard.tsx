import type { ConsultOutcome, WitchcraftSuspicion } from "@/types/peasant";

type Props = {
  outcome: Exclude<ConsultOutcome, { status: "empty" }>;
};

const WITCH_ORDER: readonly WitchcraftSuspicion[] = [
  "None",
  "Low",
  "Moderate",
  "High",
  "Certain witchcraft",
  "Depends who is watching",
] as const;

function witchIndex(level: WitchcraftSuspicion): number {
  const i = WITCH_ORDER.indexOf(level);
  return i >= 0 ? i : 0;
}

function scoreAccent(score: number): string {
  if (score <= 2)
    return "bg-gradient-to-br from-rose-100/95 to-rose-50 ring-rose-950/22";
  if (score <= 5)
    return "bg-gradient-to-br from-amber-50 to-orange-50/92 ring-amber-900/25";
  if (score <= 8)
    return "bg-gradient-to-br from-lime-50 to-emerald-50/93 ring-emerald-900/20";
  return "bg-gradient-to-br from-yellow-50 to-amber-100/90 ring-amber-900/26";
}

function WitchMeter({ level }: { level: WitchcraftSuspicion }) {
  const idx = witchIndex(level);
  return (
    <div className="mt-2">
      <p className="text-[11px] text-zinc-500">
        For entertainment. Not a real witchometer.
      </p>
      <div className="mt-1 flex gap-0.5 rounded-md bg-black/10 p-0.5" role="img" aria-label={`Witchcraft suspicion: ${level}`}>
        {WITCH_ORDER.map((_, i) => (
          <div
            key={`seg-${i}`}
            className={`h-2 min-w-[6px] flex-1 rounded-sm transition-colors duration-150 ${
              i <= idx
                ? i >= 4
                  ? "bg-purple-950/90"
                  : i >= 2
                    ? "bg-violet-700/95"
                    : "bg-purple-400/90"
                : "bg-white/65"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function ResultCard({ outcome }: Props) {
  if (outcome.status === "refused") {
    return (
      <div className="relative rounded-2xl border border-rose-900/20 bg-rose-50 px-6 py-5 text-base text-rose-950 shadow-sm ring-1 ring-rose-100">
        <p className="font-medium">{outcome.message}</p>
        <p className="mt-3 text-sm text-rose-900/85">
          Try something modern and silly—not mean.
        </p>
      </div>
    );
  }

  const { result } = outcome;
  return (
    <div className="proclamation-shell rounded-2xl border border-amber-950/15 bg-gradient-to-br from-[#fdf6e9] via-white to-[#f4ead7] px-6 py-6 pb-8 shadow-md ring-1 ring-amber-950/10">
      <div className="space-y-4">
        <header className="result-intro">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-900/70">
            The peasant has spoken.
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
            “{result.input}” in the commons
          </h2>
        </header>
        <dl className="grid gap-3 text-sm sm:grid-cols-2 stagger-rows">
          <div
            className={`st-row rounded-xl p-3 ring-1 ring-inset backdrop-blur-[1px] ${scoreAccent(result.understandingScore)}`}
          >
            <dt className="text-xs uppercase tracking-wide text-zinc-600">
              Understanding
              <span className="block font-normal lowercase text-zinc-500">
                (divine guesswork)
              </span>
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-900 tabular-nums">
              {result.understandingScore}
              <span className="text-sm font-normal text-zinc-500"> / 10</span>
            </dd>
          </div>
          <div className="st-row rounded-xl bg-white/72 p-3 ring-1 ring-amber-900/12 backdrop-blur-[1px]">
            <dt className="text-xs uppercase tracking-wide text-zinc-500">
              Likely reaction
            </dt>
            <dd className="mt-1 font-medium text-zinc-900">
              {result.likelyReaction}
            </dd>
          </div>
          <div className="st-row rounded-xl bg-white/72 p-3 ring-1 ring-amber-900/12 backdrop-blur-[1px] sm:col-span-2">
            <dt className="text-xs uppercase tracking-wide text-zinc-500">
              Peasant explanation
            </dt>
            <dd className="mt-2 text-base leading-relaxed text-zinc-800">
              {result.peasantExplanation}
            </dd>
          </div>
          <div className="st-row rounded-xl bg-white/72 p-3 ring-1 ring-amber-900/12 backdrop-blur-[1px]">
            <dt className="text-xs uppercase tracking-wide text-zinc-500">
              Witchcraft suspicion
            </dt>
            <dd className="mt-1 font-medium text-zinc-900">
              {result.witchcraftSuspicion}
              <WitchMeter level={result.witchcraftSuspicion} />
            </dd>
          </div>
          <div className="st-row rounded-xl bg-white/72 p-3 ring-1 ring-amber-900/12 backdrop-blur-[1px]">
            <dt className="text-xs uppercase tracking-wide text-zinc-500">
              Would they survive using it?
            </dt>
            <dd className="mt-1 font-medium text-zinc-900">{result.survivalChance}</dd>
          </div>
          <div className="st-row rounded-xl bg-white/72 p-3 ring-1 ring-amber-900/12 backdrop-blur-[1px] sm:col-span-2">
            <dt className="text-xs uppercase tracking-wide text-zinc-500">
              Medieval name
            </dt>
            <dd className="mt-1 text-lg font-semibold text-zinc-900">
              {result.medievalName}
            </dd>
          </div>
          <div className="st-row rounded-xl border border-dashed border-amber-950/30 bg-white/88 p-4 ring-amber-950/14 sm:col-span-2">
            <dt className="text-xs uppercase tracking-wide text-zinc-500">
              Verdict
              <span className="block font-normal lowercase text-zinc-500">
                (the commons have decided)
              </span>
            </dt>
            <dd className="mt-2 text-lg font-semibold leading-snug text-zinc-900">
              {result.finalVerdict}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
