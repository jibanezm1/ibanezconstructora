import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ibanez Constructora",
  description: "Sitio web en construccion de Ibanez Constructora",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
