import { PeasantChecker } from "@/components/PeasantChecker";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-[#f7f0e4] text-zinc-900">
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-12 px-4 py-10 pb-28 sm:px-6 sm:py-14 sm:pb-32">
        <header className="space-y-4 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-900/80">
            WouldAPeasant.com
          </p>
          <p className="text-xs italic text-zinc-600">
            Voluntary village quest board. Nobody grades you; the commune only
            judges your Wi‑Fi bill.
          </p>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-zinc-950 sm:text-4xl">
            Would a Medieval Peasant Understand This?
          </h1>
          <p className="max-w-prose text-lg leading-relaxed text-zinc-700">
            Type a modern thing and see how badly it would confuse a person from
            the Middle Ages.
          </p>
          <p className="text-sm font-medium text-amber-900/90">
            A historically unserious entertainment tool.
          </p>
        </header>

        <PeasantChecker />

        <section className="max-w-prose space-y-4 text-sm leading-relaxed text-zinc-700">
          <h2 className="font-display text-lg font-semibold text-zinc-900">
            What is this?
          </h2>
          <p>
            A one-page joke engine: you bring a modern noun—app, trend, gadget,
            corporate ritual—and it returns a tiny story about how an{" "}
            <em>imaginary</em> medieval villager might misunderstand it. No
            homework, no grades, no peer review with chainmail.
          </p>
          <p>
            Everything runs in your browser. There is no chatbot API, no account,
            and no database—just templates, categories, and a stubborn little
            hash function doing its best.
          </p>
        </section>

        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
