// Estructura del archivo de datos de cada evento (eventos/<slug>.json).
// Todos los campos marcados con ? son opcionales: si no los pones,
// esa sección simplemente no aparece en la invitación.

export type TipoEvento =
  | "xv"
  | "boda"
  | "bautizo"
  | "cumpleanos"
  | "comunion"
  | "graduacion"
  | "otro";

export interface Lugar {
  /** Título de la tarjeta, ej. "Ceremonia religiosa" */
  titulo?: string;
  /** Nombre del lugar, ej. "Parroquia de San Vicente Ferrer" */
  nombre: string;
  direccion: string;
  /** Hora en formato 24 h, ej. "19:00" */
  hora?: string;
  /** Enlace de Google Maps. Si no lo pones, se arma con el nombre y la dirección. */
  mapa?: string;
  /** Foto del lugar, ej. "/eventos/julieta-xv/salon.webp" */
  foto?: string;
}

export interface GrupoPersonas {
  titulo: string;
  nombres: string[];
}

export interface Evento {
  /** Se toma del nombre del archivo; es la ruta de la invitación. */
  slug: string;
  /** Uno de los 50 estilos, ej. "clasico-rosa". Lista completa en el catálogo. */
  estilo: string;
  tipo: TipoEvento;
  /** true solo para los ejemplos que quieres mostrar en tu página principal. */
  ejemplo?: boolean;
  /** Texto pequeño de la portada, ej. "Mis XV años" o "Nos casamos" */
  titulo: string;
  /** Uno o dos nombres. Con dos se muestran como "Ana & Luis". */
  nombres: string[];
  /** Fecha y hora del evento con zona horaria, ej. "2027-07-02T19:00:00-06:00" */
  fecha: string;
  /** Zona horaria para mostrar fechas. Por defecto America/Mexico_City. */
  zonaHoraria?: string;
  portada?: { foto?: string; frase?: string };
  mensaje?: { texto: string; firma?: string };
  cancion?: { archivo: string; titulo?: string; artista?: string; frase?: string };
  /** Padres, padrinos, madrinas, damas, etc. */
  personas?: GrupoPersonas[];
  ceremonia?: Lugar;
  recepcion?: Lugar;
  vestimenta?: { titulo?: string; ellos?: string; ellas?: string; nota?: string };
  galeria?: string[];
  sobres?: { titulo?: string; texto?: string; mesaRegalos?: { nombre: string; url: string }[] };
  aviso?: string;
  confirmacion?: {
    /** Número de WhatsApp con lada de país, sin + ni espacios, ej. "529711234567" */
    whatsapp?: string;
    /** Fecha límite para confirmar, ej. "2027-06-15" */
    fechaLimite?: string;
    /** Enlace opcional a un formulario (Google Forms, etc.) */
    formulario?: string;
    /** Máximo de asistentes que se puede elegir al confirmar. Por defecto 10. */
    maxPases?: number;
  };
  /** Texto final de la invitación. */
  pie?: string;
}
