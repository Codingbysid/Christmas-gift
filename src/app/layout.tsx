import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0A0A0B",
  colorScheme: "dark",
};

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "The Great Perhaps — For Savannah",
  description:
    "Contact Sheet No. 01 — Roll 01, Dec 25, 2026. A 35mm darkroom proof sheet curated for Savannah.",
  openGraph: {
    title: "The Great Perhaps — For Savannah",
    description:
      "Contact Sheet No. 01 — Roll 01, Dec 25, 2026. A 35mm darkroom proof sheet curated for Savannah.",
    type: "website",
    siteName: "The Great Perhaps",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Great Perhaps — For Savannah",
    description:
      "Contact Sheet No. 01 — Roll 01, Dec 25, 2026. A 35mm darkroom proof sheet curated for Savannah.",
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
      className={`${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#0A0A0B] text-[#F4F2ED] antialiased relative">
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-40 opacity-[0.035]"
        />
        {children}
      </body>
    </html>
  );
}
