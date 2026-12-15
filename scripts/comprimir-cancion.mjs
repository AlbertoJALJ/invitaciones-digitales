// Recorta y comprime una canción a MP3 de 96 kbps (2-3 MB por canción completa).
// Requiere ffmpeg (en Mac: brew install ffmpeg).
// Uso: npm run cancion -- <archivo-original> <evento> [inicio-seg] [duracion-seg]
// Ej.: npm run cancion -- ~/Downloads/cancion.m4a julieta-xv 30 90
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [entrada, slug, inicio, duracion] = process.argv.slice(2);
if (!entrada || !slug) {
  console.error("Uso: npm run cancion -- <archivo-original> <evento> [inicio-seg] [duracion-seg]");
  process.exit(1);
}
const carpeta = path.join(process.cwd(), "public", "eventos", slug);
fs.mkdirSync(carpeta, { recursive: true });
const salida = path.join(carpeta, "cancion.mp3");
const args = ["-y", "-loglevel", "error"];
if (inicio) args.push("-ss", String(inicio));
args.push("-i", entrada);
if (duracion) args.push("-t", String(duracion));
const filtros = ["afade=t=in:d=1.5"];
if (duracion) filtros.push(`afade=t=out:st=${Math.max(0, Number(duracion) - 3)}:d=3`);
args.push("-vn", "-map_metadata", "-1", "-af", filtros.join(","), "-codec:a", "libmp3lame", "-b:a", "96k", salida);
try {
  execFileSync("ffmpeg", args, { stdio: "inherit" });
} catch {
  console.error("No se pudo convertir. ¿Tienes ffmpeg instalado? En Mac: brew install ffmpeg");
  process.exit(1);
}
const mb = (fs.statSync(salida).size / 1024 / 1024).toFixed(2);
console.log(`Listo: public/eventos/${slug}/cancion.mp3 (${mb} MB)\nEn el JSON usa: "archivo": "/eventos/${slug}/cancion.mp3"`);
