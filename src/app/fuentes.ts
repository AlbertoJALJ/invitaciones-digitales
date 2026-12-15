// Tipografías de Google Fonts. Next.js las descarga al compilar y las sirve
// desde tu propio sitio (sin costo). Las opciones deben ser literales.
// preload:false = cada página solo baja
// las fuentes que su tema realmente usa.
import {
  Allura,
  Bodoni_Moda,
  Cinzel,
  Cormorant_Garamond,
  Dancing_Script,
  Fraunces,
  Great_Vibes,
  Italiana,
  Josefin_Sans,
  Lato,
  Montserrat,
  Mrs_Saint_Delafield,
  Parisienne,
  Pinyon_Script,
  Playfair_Display,
  Yeseva_One,
} from "next/font/google";

const greatVibes = Great_Vibes({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-great-vibes" });
const pinyon = Pinyon_Script({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-pinyon" });
const parisienne = Parisienne({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-parisienne" });
const allura = Allura({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-allura" });
const dancing = Dancing_Script({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-dancing" });
const delafield = Mrs_Saint_Delafield({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-delafield" });
const cinzel = Cinzel({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-cinzel" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-cormorant" });
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--font-playfair" });
const italiana = Italiana({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-italiana" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--font-bodoni" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--font-fraunces" });
const yeseva = Yeseva_One({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--font-yeseva" });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600"], variable: "--font-montserrat" });
const lato = Lato({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "700"], variable: "--font-lato" });
const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "600"], variable: "--font-josefin" });

export const variablesDeFuentes = [
  greatVibes, pinyon, parisienne, allura, dancing, delafield, cinzel, cormorant,
  playfair, italiana, bodoni, fraunces, yeseva, montserrat, lato, josefin,
]
  .map((f) => f.variable)
  .join(" ");
