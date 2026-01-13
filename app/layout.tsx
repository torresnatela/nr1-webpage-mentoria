import type { Metadata } from "next";
import { Baloo_2 } from "next/font/google";
import "./globals.css";

const baloo2 = Baloo_2({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-baloo2",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Webinário: Análise de Riscos Psicossociais | Renovi Saúde",
  description: "Aprenda a realizar uma Análise de Riscos Psicossociais corretamente conforme a nova NR-1. Webinário ao vivo com especialistas da Renovi Saúde.",
  keywords: "NR-1, riscos psicossociais, análise de riscos, saúde mental, COPSOQ, webinário, capacitação",
  authors: [{ name: "Renovi Saúde" }],
  openGraph: {
    title: "Webinário: Análise de Riscos Psicossociais | Renovi Saúde",
    description: "Aprenda a realizar uma Análise de Riscos Psicossociais corretamente conforme a nova NR-1.",
    type: "website",
    locale: "pt_BR",
    siteName: "Renovi Saúde",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={baloo2.variable}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
