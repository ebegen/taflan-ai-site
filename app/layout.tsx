import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";

// Sans body — Geist (Vercel's house sans, comfortable for long reading).
const sans = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-stack",
  display: "swap",
});

// Display — Space Grotesk for editorial headlines. Slightly more
// character than Geist, still cleanly modern. Pairs well as headline
// + body sibling.
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display-stack",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-stack",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TAFLAN — Software studio for the next decade",
  description:
    "TAFLAN is a tech studio building mobile apps, web platforms, AI products, and games for ambitious teams. From idea to App Store, faster.",
  metadataBase: new URL("https://taflan-ai.vercel.app"),
  openGraph: {
    title: "TAFLAN — Software that thinks.",
    description:
      "Mobile, Web, AI, Games. Engineered for teams that want to ship.",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TAFLAN",
    description: "Software that thinks.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${display.variable} ${mono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--ink)]">
        <SiteNav />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
