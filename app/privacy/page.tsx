import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy — Would a Medieval Peasant Understand This?",
  description:
    "Privacy notice for WouldAPeasant.com: local processing, no accounts, no analytics in MVP.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-[70vh] bg-[#f7f0e4] px-4 py-12 text-zinc-900">
      <article className="mx-auto max-w-prose rounded-3xl bg-white/80 p-6 shadow-md ring-1 ring-amber-950/15 sm:p-10">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-900/80">
          WouldAPeasant.com
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold">Privacy</h1>
        <p className="mt-8 text-base leading-relaxed text-zinc-700">
          <strong>No accounts.</strong> This site doesn’t require signup, passwords,
          or profiles.
        </p>
        <p className="mt-6 text-base leading-relaxed text-zinc-700">
          <strong>No deliberate personal-information collection.</strong> You never
          have to submit your email, phone number, or real name here.
        </p>
        <p className="mt-6 text-base leading-relaxed text-zinc-700">
          <strong>Generation happens locally in your browser for the MVP:</strong>
          phrases you type stay on-device for assembling the gag; there&apos;s no
          custom database on our side capturing your prompts.
        </p>
        <p className="mt-6 text-base leading-relaxed text-zinc-700">
          <strong>No payments.</strong> No checkout, invoices, cards, billing
          details.
        </p>
        <p className="mt-6 text-base leading-relaxed text-zinc-700">
          <strong>Analytics caveat.</strong> Basic analytics{" "}
          <em>may</em> be introduced later purely for traffic aggregates. If they
          are, this page will get an updated disclosure before anything meaningful
          ships.
        </p>
        <p className="mt-10 text-base leading-relaxed text-zinc-700">
          Questions about this notice? Complain to your local pigeon—carrier rates
          may apply—or open an issue wherever this project&apos;s repo lives once
          it&apos;s public.
        </p>
        <p className="mt-10">
          <Link href="/" className="font-semibold text-amber-900 underline-offset-4 hover:underline">
            ← Back home
          </Link>
        </p>
      </article>
    </div>
  );
}
