import type { Metadata, Viewport } from "next";
import { variablesDeFuentes } from "./fuentes";
import { NEGOCIO, SITIO_URL } from "@/lib/config";
import "./globals.css";
import "@/styles/temas.css";
import "@/styles/disenos.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITIO_URL),
  title: `${NEGOCIO.nombre} · ${NEGOCIO.lema}`,
  description: "Invitaciones digitales para XV años, bodas, bautizos y más: canción, cuenta regresiva, mapas y confirmación por WhatsApp.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8ece8",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={variablesDeFuentes}>
      <body>{children}</body>
    </html>
  );
}
