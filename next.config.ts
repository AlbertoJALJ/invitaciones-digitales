import type { NextConfig } from "next";

// Exportación estática: `npm run build` genera la carpeta `out/`,
// que se publica tal cual en Cloudflare Pages (gratis).
// En GitHub Pages el sitio vive en /invitaciones-digitales, así que ahí se
// compila con NEXT_PUBLIC_BASE_PATH=/invitaciones-digitales (ver el workflow).
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
