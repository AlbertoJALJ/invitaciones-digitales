import type { Evento, Lugar, TipoEvento } from "./tipos";

export const ZONA_POR_DEFECTO = "America/Mexico_City";

export function zona(evento: Evento) {
  return evento.zonaHoraria || ZONA_POR_DEFECTO;
}

export function partesFecha(fechaIso: string, zonaHoraria: string) {
  const d = new Date(fechaIso);
  const parte = (op: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("es-MX", { timeZone: zonaHoraria, ...op }).format(d);
  return {
    dia: parte({ day: "2-digit" }),
    mes: parte({ month: "long" }),
    anio: parte({ year: "numeric" }),
    diaSemana: parte({ weekday: "long" }),
    larga: parte({ weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  };
}

/** "19:00" -> "7:00 p.m." */
export function formatoHora(hora?: string) {
  if (!hora) return "";
  const [h, m = "00"] = hora.split(":");
  const n = Number(h);
  if (Number.isNaN(n)) return hora;
  const sufijo = n >= 12 ? "p.m." : "a.m.";
  const h12 = n % 12 === 0 ? 12 : n % 12;
  return `${h12}:${m.padStart(2, "0")} ${sufijo}`;
}

export function enlaceMapa(lugar: Lugar) {
  if (lugar.mapa) return lugar.mapa;
  const consulta = encodeURIComponent(`${lugar.nombre}, ${lugar.direccion}`);
  return `https://www.google.com/maps/search/?api=1&query=${consulta}`;
}

export function nombresUnidos(nombres: string[]) {
  return nombres.length > 1
    ? `${nombres.slice(0, -1).join(", ")} & ${nombres[nombres.length - 1]}`
    : nombres[0] ?? "";
}

export function iniciales(nombres: string[]) {
  return nombres
    .slice(0, 2)
    .map((n) => n.trim().charAt(0).toUpperCase())
    .join(nombres.length > 1 ? "&" : "");
}

function aFormatoGoogle(d: Date) {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Enlace para agregar el evento a Google Calendar (duración por defecto: 6 horas). */
export function enlaceCalendario(evento: Evento) {
  const inicio = new Date(evento.fecha);
  const fin = new Date(inicio.getTime() + 6 * 60 * 60 * 1000);
  const lugar = evento.recepcion ?? evento.ceremonia;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${evento.titulo} · ${nombresUnidos(evento.nombres)}`,
    dates: `${aFormatoGoogle(inicio)}/${aFormatoGoogle(fin)}`,
    details: "¡Te esperamos!",
    location: lugar ? `${lugar.nombre}, ${lugar.direccion}` : "",
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function enlaceWhatsapp(numero: string, texto: string) {
  return `https://wa.me/${numero.replace(/\D/g, "")}?text=${encodeURIComponent(texto)}`;
}

const ARTICULO: Record<TipoEvento, string> = {
  xv: "los XV años de",
  boda: "la boda de",
  bautizo: "el bautizo de",
  cumpleanos: "el cumpleaños de",
  comunion: "la primera comunión de",
  graduacion: "la graduación de",
  otro: "el evento de",
};

/** "los XV años de Julieta", "la boda de Ana & Luis" (para el mensaje de WhatsApp) */
export function nombreDelEvento(evento: Evento) {
  return `${ARTICULO[evento.tipo] ?? ARTICULO.otro} ${nombresUnidos(evento.nombres)}`;
}
