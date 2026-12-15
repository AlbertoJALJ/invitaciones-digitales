// Reduce una foto a WebP de 1600 px de ancho (pesa ~150-300 KB).
// Requiere ffmpeg (en Mac: brew install ffmpeg).
// Uso: npm run foto -- <foto-original> <evento> [nombre-salida]
// Ej.: npm run foto -- ~/Downloads/IMG_1234.jpg julieta-xv portada
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [entrada, slug, nombre = "portada"] = process.argv.slice(2);
if (!entrada || !slug) {
  console.error("Uso: npm run foto -- <foto-original> <evento> [nombre-salida]");
  process.exit(1);
}
const carpeta = path.join(process.cwd(), "public", "eventos", slug);
fs.mkdirSync(carpeta, { recursive: true });
const salida = path.join(carpeta, `${nombre}.webp`);
try {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", entrada, "-vf", "scale='min(1600,iw)':-2", "-quality", "80", salida], { stdio: "inherit" });
} catch {
  console.error("No se pudo convertir. ¿Tienes ffmpeg instalado? En Mac: brew install ffmpeg");
  process.exit(1);
}
const kb = Math.round(fs.statSync(salida).size / 1024);
console.log(`Listo: public/eventos/${slug}/${nombre}.webp (${kb} KB)\nEn el JSON usa: "/eventos/${slug}/${nombre}.webp"`);
