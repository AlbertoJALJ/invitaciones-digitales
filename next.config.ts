import type { NextConfig } from "next";

// Exportación estática: `npm run build` genera la carpeta `out/`,
// que se publica tal cual en Cloudflare Pages (gratis).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
