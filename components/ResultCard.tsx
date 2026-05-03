import type { ConsultOutcome } from "@/types/peasant";

type Props = {
  outcome: Exclude<ConsultOutcome, { status: "empty" }>;
};

export function ResultCard({ outcome }: Props) {
  if (outcome.status === "refused") {
    return (
      <div className="rounded-2xl border border-rose-900/20 bg-rose-50 px-6 py-5 text-base text-rose-950 shadow-sm ring-1 ring-rose-100">
        <p className="font-medium">{outcome.message}</p>
        <p className="mt-3 text-sm text-rose-900/85">
          Try something modern and silly—not mean.
        </p>
      </div>
    );
  }

  const { result } = outcome;
  return (
    <div className="space-y-4 rounded-2xl border border-amber-950/15 bg-gradient-to-br from-[#fdf6e9] via-white to-[#f4ead7] px-6 py-6 shadow-md ring-1 ring-amber-950/10">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-amber-900/70">
          The peasant has spoken.
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl">
          “{result.input}” in the commons
        </h2>
      </header>
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div className="rounded-xl bg-white/70 p-3 ring-1 ring-amber-900/12">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Understanding score
          </dt>
          <dd className="mt-1 text-lg font-semibold text-zinc-900">
            {result.understandingScore}
            <span className="text-sm font-normal text-zinc-500"> / 10</span>
          </dd>
        </div>
        <div className="rounded-xl bg-white/70 p-3 ring-1 ring-amber-900/12">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Likely reaction
          </dt>
          <dd className="mt-1 font-medium text-zinc-900">{result.likelyReaction}</dd>
        </div>
        <div className="rounded-xl bg-white/70 p-3 ring-1 ring-amber-900/12 sm:col-span-2">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Peasant explanation
          </dt>
          <dd className="mt-2 text-base leading-relaxed text-zinc-800">
            {result.peasantExplanation}
          </dd>
        </div>
        <div className="rounded-xl bg-white/70 p-3 ring-1 ring-amber-900/12">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Witchcraft suspicion
          </dt>
          <dd className="mt-1 font-medium text-zinc-900">{result.witchcraftSuspicion}</dd>
        </div>
        <div className="rounded-xl bg-white/70 p-3 ring-1 ring-amber-900/12">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Would they survive using it?
          </dt>
          <dd className="mt-1 font-medium text-zinc-900">{result.survivalChance}</dd>
        </div>
        <div className="rounded-xl bg-white/70 p-3 ring-1 ring-amber-900/12 sm:col-span-2">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Medieval name
          </dt>
          <dd className="mt-1 text-lg font-semibold text-zinc-900">{result.medievalName}</dd>
        </div>
        <div className="rounded-xl border border-dashed border-amber-950/25 bg-white/85 p-4 sm:col-span-2">
          <dt className="text-xs uppercase tracking-wide text-zinc-500">
            Final verdict
          </dt>
          <dd className="mt-2 text-lg font-semibold leading-snug text-zinc-900">
            {result.finalVerdict}
          </dd>
        </div>
      </dl>
    </div>
  );
}
