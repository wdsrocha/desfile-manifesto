import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const productionUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(productionUrl),
  title: "Desfile Manifesto Amazonense",
  description:
    "Hoje em Manaus, no Amazonas Shopping: o Desfile Manifesto Amazonense no lançamento da Expo Favela Amazonas 2026, realização da CUFA — moda autoral amazonense.",
  keywords: [
    "desfile",
    "moda autoral",
    "moda amazonense",
    "Manaus",
    "Fashion Revolution",
    "Teia Nacional",
    "Expo Favela",
    "CUFA",
    "moda indígena",
    "afro",
  ],
  openGraph: {
    title: "Desfile Manifesto Amazonense",
    description:
      "Hoje em Manaus: o Desfile Manifesto Amazonense no Amazonas Shopping, no lançamento da Expo Favela Amazonas 2026.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
