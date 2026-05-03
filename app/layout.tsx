import type { Metadata } from "next";
import { Crimson_Pro, DM_Sans } from "next/font/google";
import { EdgePeasant } from "@/components/EdgePeasant";
import "./globals.css";

const display = Crimson_Pro({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const sans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const SITE = new URL("https://WouldAPeasant.com");

export const metadata: Metadata = {
  metadataBase: SITE,
  title: {
    default: "Would a Medieval Peasant Understand This?",
    template: "%s — WouldAPeasant.com",
  },
  description:
    "Type a modern object, trend, app, or idea and see how a medieval peasant would misunderstand it. A funny one-page internet tool.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.toString(),
    siteName: "WouldAPeasant.com",
    title: "Would a Medieval Peasant Understand This?",
    description:
      "Type a modern thing and get a repeatable, screenshot-friendly medieval confusion card. Entertainment only.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Would a Medieval Peasant Understand This?",
    description:
      "Modern nonsense, medieval misunderstandings—all generated locally in your browser.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} h-full scroll-smooth antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-[#f7f0e4] font-sans text-zinc-900">
        <div className="pointer-events-none fixed inset-0 z-0 grain-vignette" aria-hidden />
        <div className="relative z-10 flex min-h-full flex-col">{children}</div>
        <EdgePeasant />
      </body>
    </html>
  );
}
