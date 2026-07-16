import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Peace Folly — Cybersécurité, Data & IA",
  description:
    "Portfolio de Peace Folly : cybersécurité, analyse de données et intelligence artificielle au service de la confiance numérique.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
