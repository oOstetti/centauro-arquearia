import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Centauro Arquearia",
  description: "Site oficial da Centauro Arquearia",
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
