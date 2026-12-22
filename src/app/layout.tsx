import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Young_Serif } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const display = Young_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400" });
const sans = Instrument_Sans({ variable: "--font-sans", subsets: ["latin"] });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const title = `${site.name}, painter`;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: { title, description: site.description, url: "/", siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#f3cfd3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
