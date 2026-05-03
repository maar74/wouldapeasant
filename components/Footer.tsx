import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-amber-950/15 bg-black/[0.02] px-4 py-10 text-center text-xs text-zinc-600">
      <p className="font-medium text-zinc-800">
        A historically unserious entertainment tool.
      </p>
      <p className="mx-auto mt-3 max-w-md leading-relaxed">
        WouldAPeasant.com is not claiming how real medieval villagers thought—only
        what an imaginary online peasant might do after too much rye.
      </p>
      <nav className="mt-6 flex justify-center gap-6 text-[0.8125rem] font-medium">
        <Link href="/privacy" className="text-amber-900 underline-offset-4 hover:underline">
          Privacy
        </Link>
        <Link href="/disclaimer" className="text-amber-900 underline-offset-4 hover:underline">
          Disclaimer
        </Link>
      </nav>
    </footer>
  );
}
