import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "no.Lab Brand Builder™",
  description:
    "Plataforma interactiva para construir marcas inevitables bajo el estándar no.Lab.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#08080a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="grain min-h-screen lab-backdrop no-select">{children}</body>
    </html>
  );
}
