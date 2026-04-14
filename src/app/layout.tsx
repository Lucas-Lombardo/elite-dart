import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EliteDarts - Leader du Jeu de Flechettes en France",
    template: "%s | EliteDarts",
  },
  description:
    "Les plus grandes marques mondiales de flechettes, avec un service Francais. Flechettes, cibles, accessoires - livraison rapide en France.",
  metadataBase: new URL("https://elitedarts.fr"),
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "EliteDarts",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
