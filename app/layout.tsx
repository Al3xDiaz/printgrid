import type { Metadata } from "next";
import AppShell from "@/app/components/shared/AppShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "PrintGrid — Herramientas de impresión",
  description: "Imprimí imágenes, fotos carnet, CV y documentos directamente desde el navegador",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full bg-gray-50">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
