// Prefijo para publicar el sitio en una subcarpeta, como GitHub Pages
// (https://usuario.github.io/invitaciones-digitales/). En Cloudflare Pages
// o en tu Mac se deja vacío. Se configura con NEXT_PUBLIC_BASE_PATH.
export const BASE = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");

/** Agrega el prefijo a rutas internas que empiezan con "/" (fotos, canciones, enlaces). */
export function ruta(p?: string): string {
  if (!p) return "";
  return p.startsWith("/") && !p.startsWith("//") ? `${BASE}${p}` : p;
}
