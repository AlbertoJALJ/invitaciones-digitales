// Datos de tu negocio. Aparecen en la página principal (catálogo)
// y en el crédito al pie de cada invitación.
export const NEGOCIO = {
  nombre: "Invitaciones Digitales",
  lema: "Elegancia que anuncia momentos inolvidables",
  ciudad: "Juchitán, Oaxaca",
  /** Tu WhatsApp de ventas con lada de país, sin + ni espacios. Déjalo vacío para ocultar el botón. */
  whatsapp: "",
  /** Mostrar "Invitación digital por ..." al pie de cada invitación. */
  credito: true,
};

/**
 * Dirección pública del sitio (para la vista previa al compartir en WhatsApp).
 * En Cloudflare Pages ponla como variable de entorno NEXT_PUBLIC_SITIO_URL,
 * ej. https://invitaciones.pages.dev
 */
export const SITIO_URL = process.env.NEXT_PUBLIC_SITIO_URL || "http://localhost:3000";
