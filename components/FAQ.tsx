const items = [
  {
    q: "Is this historically accurate?",
    a: 'No. This is a joke premise with medieval flavor—not a citation-backed model of medieval life. Think “cartoon commons,” not a seminar.',
  },
  {
    q: "How does it work?",
    a: 'Your phrase is categorized with simple keywords, then spun into a repeatable story using deterministic randomness seeded from your text—entirely in your browser.',
  },
  {
    q: "Can I share the result?",
    a: 'Yes—copy it, screenshot it, confuse your group chat politely. Same input generally yields the same card so the bit stays coherent.',
  },
  {
    q: 'Why does everything look like witchcraft?',
    a: 'Because blaming witchcraft is a timeless UI pattern for encountering unfamiliar utensils.',
  },
  {
    q: "Can I suggest more examples?",
    a: 'Sure—tell a friend who can tell another friend… or fork the repo and add synonyms to the matcher if you swing that way.',
  },
] as const;

export function FAQ() {
  return (
    <section className="rounded-3xl bg-white/60 px-4 py-10 ring-1 ring-amber-950/10 backdrop-blur-sm sm:px-8">
      <h2 className="text-xl font-semibold text-zinc-900 sm:text-2xl">
        FAQ
      </h2>
      <p className="mt-2 max-w-prose text-sm text-zinc-600">
        Short answers—like a monk who skimmed Wikipedia once.
      </p>
      <div className="mt-8 space-y-4">
        {items.map(({ q, a }) => (
          <details
            key={q}
            className="group rounded-2xl border border-zinc-200/80 bg-white/90 px-4 py-3 open:shadow-md"
          >
            <summary className="cursor-pointer select-none font-medium text-zinc-900 [&::-webkit-details-marker]:hidden">
              {q}
              <span className="float-right ml-4 text-xs text-amber-800/75">
                ▸
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-zinc-700">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
