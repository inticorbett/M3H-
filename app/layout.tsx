import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M3H Field — Orden de Trabajo",
  description: "Gestión de órdenes de trabajo para M3H Climatización",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
