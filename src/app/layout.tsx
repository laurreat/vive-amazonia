import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { foundation } from "@/data/foundation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fundacionviveamazonia.org"),
  title: {
    default: `${foundation.name} — ${foundation.tagline}`,
    template: `%s | ${foundation.name}`,
  },
  description: foundation.mission,
  icons: {
    icon: [
      { url: "/logos/isotipo.svg", type: "image/svg+xml" },
      { url: "/logos/isotipo.png", type: "image/png" },
    ],
    apple: "/logos/isotipo.png",
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: foundation.name,
    title: `${foundation.name} — ${foundation.tagline}`,
    description: foundation.mission,
    images: [{ url: "/logos/logo-horizontal.png", width: 1400, height: 485, alt: foundation.name }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${manrope.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-selva focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-pine"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
