// Crea un evento nuevo a partir de la plantilla.
// Uso: npm run nuevo -- julieta-xv clasico-rosa
import fs from "node:fs";
import path from "node:path";

const [slug, estilo] = process.argv.slice(2);
if (!slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
  console.error("Uso: npm run nuevo -- <nombre-del-evento> [estilo]\nEj.: npm run nuevo -- julieta-xv clasico-rosa\n(solo minúsculas, números y guiones)");
  process.exit(1);
}
const raiz = process.cwd();
const destino = path.join(raiz, "eventos", `${slug}.json`);
if (fs.existsSync(destino)) {
  console.error(`Ya existe eventos/${slug}.json`);
  process.exit(1);
}
let texto = fs.readFileSync(path.join(raiz, "eventos", "_plantilla.json"), "utf8").replaceAll("SLUG", slug);
if (estilo) texto = texto.replace('"clasico-rosa"', JSON.stringify(estilo));
fs.writeFileSync(destino, texto);
fs.mkdirSync(path.join(raiz, "public", "eventos", slug), { recursive: true });
console.log(`Listo:
  eventos/${slug}.json          <- edita aquí los datos
  public/eventos/${slug}/       <- pon aquí portada.webp, salon.webp y cancion.mp3
Vista previa: npm run dev  y abre http://localhost:3000/${slug}/`);
