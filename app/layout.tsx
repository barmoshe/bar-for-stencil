import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Schibsted_Grotesk } from "next/font/google";
import "@/src/marketing/stencil/marketing-base.css";
import "@/src/marketing/stencil/stencil.css";

// Stencil sets type in Saans (licensed). Their own declared fallback is Schibsted
// Grotesk, so that is the stand-in here.
const brandFont = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--st-font",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stencil.bar-builds.com"),
  title: "Bar Moshe, for Stencil",
  description:
    "Full-stack and AI engineer in Tel Aviv. An app built on Stencil, and the loop of Claude Code agents that kept shipping it.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Bar Moshe, for Stencil",
    description: "An app built on Stencil, and the agents that kept shipping it.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Bar Moshe, for Stencil" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={brandFont.variable}>
      <body>
        <Script
          src="https://bar-for-companies.vercel.app/track.js"
          data-bar-for-id="stencil"
          strategy="afterInteractive"
        />
        {children}
      </body>
    </html>
  );
}
