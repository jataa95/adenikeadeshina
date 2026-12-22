import type { Metadata, Viewport } from "next";
import { Forum, Hanken_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const display = Forum({ variable: "--font-display", subsets: ["latin"], weight: "400" });
const sans = Hanken_Grotesk({ variable: "--font-sans", subsets: ["latin"] });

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

export const viewport: Viewport = { themeColor: "#120b0f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-tone="night" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
