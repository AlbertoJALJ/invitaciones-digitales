// Lee los archivos eventos/*.json al compilar y revisa que estén bien.
// Si algo falta, `npm run build` se detiene con un mensaje claro.

import fs from "node:fs";
import path from "node:path";
import type { Evento } from "./tipos";
import { buscarEstilo } from "./estilos";

const CARPETA = path.join(process.cwd(), "eventos");
const RUTAS_RESERVADAS = new Set(["muestra", "_next", "eventos", "favicon.ico"]);
const SLUG_VALIDO = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function error(archivo: string, mensaje: string): never {
  throw new Error(`\n\n[eventos/${archivo}] ${mensaje}\n`);
}

function validar(archivo: string, datos: Evento) {
  if (!SLUG_VALIDO.test(datos.slug))
    error(archivo, "El nombre del archivo solo puede tener minúsculas, números y guiones (ej. julieta-xv.json).");
  if (RUTAS_RESERVADAS.has(datos.slug)) error(archivo, `"${datos.slug}" es un nombre reservado. Usa otro.`);
  if (!buscarEstilo(datos.estilo))
    error(archivo, `El estilo "${datos.estilo}" no existe. Revisa la lista en la página principal o en el README.`);
  if (!datos.titulo) error(archivo, 'Falta "titulo".');
  if (!Array.isArray(datos.nombres) || datos.nombres.length === 0) error(archivo, 'Falta "nombres" (una lista).');
  if (!datos.fecha || Number.isNaN(new Date(datos.fecha).getTime()))
    error(archivo, 'La "fecha" no es válida. Usa el formato 2027-07-02T19:00:00-06:00');
  if (datos.confirmacion?.whatsapp && !/^\d{10,15}$/.test(datos.confirmacion.whatsapp))
    error(archivo, 'El WhatsApp de "confirmacion" debe llevar solo números con lada de país, ej. 529711234567');
  if (datos.cancion && !datos.cancion.archivo) error(archivo, 'A "cancion" le falta "archivo".');
}

let cache: Evento[] | null = null;

export function todosLosEventos(): Evento[] {
  if (cache) return cache;
  if (!fs.existsSync(CARPETA)) return (cache = []);
  cache = fs
    .readdirSync(CARPETA)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .sort()
    .map((archivo) => {
      const crudo = fs.readFileSync(path.join(CARPETA, archivo), "utf8");
      let datos: Evento;
      try {
        datos = JSON.parse(crudo);
      } catch (e) {
        error(archivo, `El JSON tiene un error de formato: ${(e as Error).message}`);
      }
      datos.slug = archivo.replace(/\.json$/, "");
      validar(archivo, datos);
      return datos;
    });
  return cache;
}

export function buscarEvento(slug: string) {
  return todosLosEventos().find((e) => e.slug === slug);
}
