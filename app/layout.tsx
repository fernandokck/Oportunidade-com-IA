import type { Metadata, Viewport } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Oportunidades com IA · Ganhe treinando inteligência artificial",
  description:
    "Grave tarefas para treinar IA. A HUB lista taxas-base de R$ 30 a R$ 67,50/h por setor, com bônus temporários que podem elevar o valor durante campanhas ativas. Confira as condições atuais.",
  keywords: [
    "Treinar IA",
    "Treinamento de IA",
    "HUB.xyz",
    "Renda extra IA",
    "Tarefas domésticas IA",
    "ParaIA",
    "Oportunidades com IA",
  ],
  icons: { icon: "/logo.jpg" },
  openGraph: {
    title: "Ganhe dinheiro treinando IA",
    description:
      "A HUB lista taxas-base de R$ 30 a R$ 67,50/h por setor e bônus temporários como Blitz +10% e Daily Boost. Confira as condições atuais.",
    images: ["/hero-person.jpg"],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#FBF8F3",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${outfit.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-cream font-sans text-ink antialiased">
        <GoogleAnalytics gaId="G-6NTBGFKVMG" />
        {children}
      </body>
    </html>
  );
}
