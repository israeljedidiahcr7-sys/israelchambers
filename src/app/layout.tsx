import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/firm";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Israel Chambers | Corporate, Litigation & Property Lawyers in Lagos",
    template: "%s | Israel Chambers",
  },
  description:
    "Israel Chambers is a Lagos-based legal practice advising companies and individuals on corporate, commercial, litigation, property and retainer matters across Nigeria.",
  keywords: [
    "lawyer Lagos",
    "corporate lawyer Nigeria",
    "litigation lawyer Lagos",
    "property lawyer Nigeria",
    "legal retainer Nigeria",
  ],
  openGraph: {
    title: "Israel Chambers | Legal Practice, Lagos",
    description:
      "Corporate, commercial, litigation and property law in Nigeria. Retainerships for local and foreign companies.",
    url: SITE_URL,
    siteName: "Israel Chambers",
    locale: "en_NG",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${lora.variable}`}>
      <body className="flex min-h-screen flex-col bg-paper text-ink-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
