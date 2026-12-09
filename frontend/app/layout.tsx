import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CII - Central de Inteligencia Imobiliaria",
  description: "Inteligencia para o mercado imobiliario",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
