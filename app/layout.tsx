import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { MotionProvider } from "@/components/ui/motion-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Finisot EFD | Digital EFD receipts for Tanzanian businesses",
  description:
    "Issue tax receipts from any device, in seconds. Register once, issue from your phone or computer, and let Finisot EFD handle the TRA link and your daily Z-report. No machine to buy.",
  keywords: [
    "EFD",
    "VFD",
    "digital EFD",
    "TRA receipts",
    "Tanzania",
    "tax receipts",
    "Z-report",
    "Finisot EFD",
  ],
  openGraph: {
    title: "Finisot EFD | Digital EFD receipts for Tanzanian businesses",
    description:
      "No machine to buy. Register once, issue from your phone or computer, and we handle the TRA link and your daily report.",
    type: "website",
    locale: "en_TZ",
    siteName: "Finisot EFD",
  },
  twitter: {
    card: "summary_large_image",
    title: "Finisot EFD | Digital EFD receipts for Tanzanian businesses",
    description:
      "No machine to buy. Register once, issue from your phone or computer, and we handle the TRA link and your daily report.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F6F7F2",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh bg-ground font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-brand px-5 py-3 text-sm font-medium text-on-dark focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
