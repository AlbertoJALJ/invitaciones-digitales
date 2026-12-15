// Datos ficticios para las muestras del catálogo (/muestra/<estilo>).
import type { Evento, TipoEvento } from "./tipos";

const CANCION = {
  archivo: "/eventos/demo/cancion.mp3",
  titulo: "Melodía de muestra",
  artista: "Invitaciones Digitales",
};

const XV: Omit<Evento, "estilo"> = {
  slug: "muestra",
  tipo: "xv",
  titulo: "Mis XV años",
  nombres: ["Valentina"],
  fecha: "2027-07-03T19:00:00-06:00",
  portada: { frase: "Hay momentos que se guardan para siempre en el corazón." },
  mensaje: {
    texto:
      "Con la bendición de Dios y el amor de mi familia, celebro mis XV años. Quiero invitarte a compartir conmigo una noche llena de alegría, emociones y recuerdos.",
    firma: "Valentina",
  },
  cancion: { ...CANCION, frase: "Gracias por ser parte de este momento tan especial en mi vida." },
  personas: [
    { titulo: "Mis padres", nombres: ["Roberto Martínez", "Lucía Hernández"] },
    { titulo: "Mis padrinos", nombres: ["Jorge Ruiz", "Carmen Ruiz"] },
  ],
  ceremonia: {
    titulo: "Ceremonia religiosa",
    nombre: "Parroquia de San Miguel",
    direccion: "Calle Ejemplo 123, Centro",
    hora: "18:00",
  },
  recepcion: {
    titulo: "Recepción",
    nombre: "Salón Los Jardines",
    direccion: "Av. Ejemplo 456, Col. Centro",
    hora: "20:00",
  },
  vestimenta: { titulo: "Formal", ellos: "Traje formal", ellas: "Vestido largo", nota: "El color rosa está reservado para la quinceañera." },
  sobres: { texto: "Tu presencia es el regalo más valioso. Si deseas tener un detalle, agradeceré tu muestra de cariño en sobre." },
  aviso: "Con cariño les informamos que nuestra celebración será solo para adultos.",
  confirmacion: { whatsapp: "520000000000", fechaLimite: "2027-06-15" },
};

const BODA: Omit<Evento, "estilo"> = {
  slug: "muestra",
  tipo: "boda",
  titulo: "Nos casamos",
  nombres: ["Daniela", "Andrés"],
  fecha: "2027-11-20T17:00:00-06:00",
  portada: { frase: "Y de pronto, todo tuvo sentido." },
  mensaje: {
    texto:
      "Después de tantos momentos juntos, decidimos unir nuestras vidas. Nos encantaría que nos acompañes a celebrar el inicio de nuestra nueva historia.",
    firma: "Daniela & Andrés",
  },
  cancion: { ...CANCION, frase: "La canción de nuestra historia." },
  personas: [
    { titulo: "Padres de la novia", nombres: ["Fernando López", "Patricia Gómez"] },
    { titulo: "Padres del novio", nombres: ["Ricardo Santos", "Elena Torres"] },
    { titulo: "Padrinos de velación", nombres: ["Luis Vega", "Mariana Vega"] },
  ],
  ceremonia: { titulo: "Ceremonia", nombre: "Templo de Santo Domingo", direccion: "Calle Ejemplo 10, Centro", hora: "17:00" },
  recepcion: { titulo: "Recepción", nombre: "Hacienda El Encanto", direccion: "Carretera Ejemplo km 5", hora: "19:30" },
  vestimenta: { titulo: "Formal", ellos: "Traje oscuro", ellas: "Vestido largo", nota: "Evitar el color blanco." },
  sobres: {
    texto: "Su presencia es nuestro mejor regalo. Si desean tener un detalle con nosotros, contamos con lluvia de sobres.",
    mesaRegalos: [{ nombre: "Mesa de regalos", url: "https://example.com" }],
  },
  aviso: "Amamos a sus pequeños, pero esta celebración será solo para adultos.",
  confirmacion: { whatsapp: "520000000000", fechaLimite: "2027-10-31" },
};

const BAUTIZO: Omit<Evento, "estilo"> = {
  slug: "muestra",
  tipo: "bautizo",
  titulo: "Mi bautizo",
  nombres: ["Mateo"],
  fecha: "2027-03-14T12:00:00-06:00",
  portada: { frase: "Un pequeño milagro de Dios." },
  mensaje: {
    texto: "Con mucha alegría queremos compartir contigo el día en que recibiré el sacramento del bautismo.",
    firma: "Mateo",
  },
  cancion: { ...CANCION, frase: "Gracias por acompañarme en este día tan especial." },
  personas: [
    { titulo: "Mis papás", nombres: ["Carlos Ramírez", "Sofía Jiménez"] },
    { titulo: "Mis padrinos", nombres: ["Miguel Ángel Ortiz", "Gabriela Ortiz"] },
  ],
  ceremonia: { titulo: "Ceremonia", nombre: "Capilla del Carmen", direccion: "Calle Ejemplo 22, Centro", hora: "12:00" },
  recepcion: { titulo: "Recepción", nombre: "Jardín Las Palmas", direccion: "Calle Ejemplo 80", hora: "14:00" },
  vestimenta: { titulo: "Casual elegante", nota: "Ven cómodo, celebraremos en jardín." },
  sobres: { texto: "Tu cariño es el mejor regalo. Si deseas tener un detalle, habrá lluvia de sobres." },
  confirmacion: { whatsapp: "520000000000", fechaLimite: "2027-03-01" },
};

const POR_TIPO: Partial<Record<TipoEvento, Omit<Evento, "estilo">>> = { xv: XV, boda: BODA, bautizo: BAUTIZO };

export function eventoDeMuestra(estilo: string, tipo: TipoEvento): Evento {
  return { ...(POR_TIPO[tipo] ?? XV), estilo };
}
