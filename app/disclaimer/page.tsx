import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Disclaimer — Would a Medieval Peasant Understand This?",
  description:
    "Entertainment disclaimer: not academic history or historical advice.",
};

export default function DisclaimerPage() {
  return (
    <div className="min-h-[70vh] bg-[#f7f0e4] px-4 py-12 text-zinc-900">
      <article className="mx-auto max-w-prose rounded-3xl bg-white/80 p-6 shadow-md ring-1 ring-amber-950/15 sm:p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-900/80">
          WouldAPeasant.com
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold">Disclaimer</h1>

        <ul className="mt-8 space-y-4 text-base leading-relaxed text-zinc-700">
          <li>
            <strong>Entertainment only.</strong> This website is humorous fiction
            with medieval seasoning—not academic history or educational authority.
          </li>
          <li>
            <strong>Results are fictional parody.</strong> Do not cite them as facts
            about medieval people, law, theology, witch trials, agrarian economics,
            or what your uncle believed after one documentary.
          </li>
          <li>
            <strong>No reliance.</strong> Do not treat anything here as guidance for
            real-world decisions—including but not limited to finance, careers,
            safety, cosmology, or whether to provoke geese.
          </li>
          <li>
            <strong>Liability joke (but sincere).</strong> The creators are not
            responsible for downstream choices blamed on consulting an imaginary
            medieval commoner avatar.
          </li>
        </ul>

        <p className="mt-10">
          <Link href="/" className="font-semibold text-amber-900 underline-offset-4 hover:underline">
            ← Back home
          </Link>
        </p>
      </article>
    </div>
  );
}
