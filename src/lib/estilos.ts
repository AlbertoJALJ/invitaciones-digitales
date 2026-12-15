// 5 diseños (estructura) × 10 temas (colores, tipografías y adornos) = 50 estilos.
// El id de un estilo es "<diseño>-<tema>", ej. "arco-salvia".

import type { TipoEvento } from "./tipos";

export type IdDiseno = "clasico" | "arco" | "editorial" | "mosaico" | "carta";
export type TipoAdorno =
  | "hojas"
  | "deco"
  | "eucalipto"
  | "acuarela"
  | "celestial"
  | "pampas"
  | "rosas"
  | "linea"
  | "tropical"
  | "bordado";

export interface Diseno {
  id: IdDiseno;
  nombre: string;
  descripcion: string;
}

export interface Tema {
  id: string;
  nombre: string;
  descripcion: string;
  adorno: TipoAdorno;
  /** Tipo de evento que se usa para su muestra en el catálogo */
  muestra: TipoEvento;
  colores: string[];
}

export const DISENOS: Diseno[] = [
  { id: "clasico", nombre: "Clásico", descripcion: "Tarjetas centradas con ramas en las esquinas, como papelería fina." },
  { id: "arco", nombre: "Arco", descripcion: "Portada en forma de arco, marcos dobles y bordes festoneados." },
  { id: "editorial", nombre: "Editorial", descripcion: "Letras grandes estilo revista y secciones a todo lo ancho." },
  { id: "mosaico", nombre: "Mosaico", descripcion: "Cuadrícula de mosaicos redondeados, moderna y dinámica." },
  { id: "carta", nombre: "Carta", descripcion: "Abre con un sobre y sello de lacre; al tocarlo suena la canción." },
];

export const TEMAS: Tema[] = [
  { id: "rosa", nombre: "Rosa palo", descripcion: "Rosa empolvado y oro rosa con ramas de hojas.", adorno: "hojas", muestra: "xv", colores: ["#f8ece8", "#d9a79c", "#b9786f"] },
  { id: "oro", nombre: "Negro y oro", descripcion: "Gala art déco: negro profundo con dorado.", adorno: "deco", muestra: "boda", colores: ["#0e0e0e", "#d4af37", "#f3e9d2"] },
  { id: "salvia", nombre: "Verde salvia", descripcion: "Salvia y crema con ramas de eucalipto.", adorno: "eucalipto", muestra: "boda", colores: ["#f1f0e8", "#9db08f", "#6b8263"] },
  { id: "azul", nombre: "Azul acuarela", descripcion: "Azul empolvado con flores en acuarela.", adorno: "acuarela", muestra: "bautizo", colores: ["#eef3f8", "#8fb0d2", "#4f6f96"] },
  { id: "lavanda", nombre: "Lavanda celestial", descripcion: "Lila tornasol con estrellas y luna.", adorno: "celestial", muestra: "xv", colores: ["#f3effa", "#b9a6dc", "#8b74b8"] },
  { id: "terracota", nombre: "Terracota boho", descripcion: "Tonos tierra, caramelo y plumas de pampa.", adorno: "pampas", muestra: "boda", colores: ["#f5ebe0", "#d6a77a", "#b5653f"] },
  { id: "vino", nombre: "Vino y oro", descripcion: "Merlot romántico con rosas y detalles dorados.", adorno: "rosas", muestra: "boda", colores: ["#f6efe9", "#7b1e2e", "#c19a5b"] },
  { id: "champagne", nombre: "Champagne minimal", descripcion: "Beige suave, mucho aire y trazos finos.", adorno: "linea", muestra: "boda", colores: ["#faf7f2", "#c8b28e", "#3b352d"] },
  { id: "esmeralda", nombre: "Esmeralda", descripcion: "Verde joya con oro y hojas tropicales.", adorno: "tropical", muestra: "xv", colores: ["#0f3b2e", "#3f8a6e", "#d8b56a"] },
  { id: "istmo", nombre: "Istmo bordado", descripcion: "Fondo de terciopelo con flores bordadas de colores, inspirado en el Istmo.", adorno: "bordado", muestra: "xv", colores: ["#141012", "#e8465a", "#f3b63f"] },
];

export interface Estilo {
  id: string;
  numero: number;
  diseno: Diseno;
  tema: Tema;
}

export const ESTILOS: Estilo[] = DISENOS.flatMap((diseno, i) =>
  TEMAS.map((tema, j) => ({
    id: `${diseno.id}-${tema.id}`,
    numero: i * TEMAS.length + j + 1,
    diseno,
    tema,
  })),
);

export function buscarEstilo(id: string): Estilo | undefined {
  return ESTILOS.find((e) => e.id === id);
}
