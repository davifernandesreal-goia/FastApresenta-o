import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fast Treino — Experiência Interativa",
  description: "Explore os modelos, a tecnologia e o sistema operacional fitness da Fast Treino.",
  openGraph: {
    title: "Fast Treino — O futuro do fitness",
    description: "Uma experiência comercial interativa para conhecer todos os formatos Fast Treino.",
    images: [{ url: "/og.png", width: 1672, height: 941, alt: "Fachada Max Top Fast Treino" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Fast Treino — O futuro do fitness",
    description: "Conheça uma nova categoria de operação fitness.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
