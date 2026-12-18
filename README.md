# Invitaciones digitales

Plantilla en **Next.js** para vender invitaciones web de XV años, bodas, bautizos, cumpleaños y eventos especiales. Cada invitación es una página que sale de **un solo archivo de datos** por cliente, y se publica **gratis** en Cloudflare Pages.

**Sitio publicado:** https://albertojalj.github.io/invitaciones-digitales/ (catálogo de los 50 estilos y ejemplos). Se actualiza solo con cada cambio en la rama `main`.

**Incluye:** portada con foto o monograma, canción con botón de play, cuenta regresiva, botón "Agregar al calendario", padres y padrinos, ceremonia y recepción con botón a Google Maps, código de vestimenta, lluvia de sobres y mesa de regalos, aviso de "solo adultos", galería, pases con el nombre de cada invitado y confirmación de asistencia por WhatsApp.

## 50 estilos

Cada estilo combina un **diseño** (estructura) con un **tema** (colores, tipografías y adornos): 5 × 10 = 50. Se elige con una sola línea del archivo del evento, por ejemplo `"estilo": "arco-salvia"`.

| Diseños | |
|---|---|
| `clasico` | Tarjetas centradas con ramas en las esquinas, como papelería fina. |
| `arco` | Portada en forma de arco, marcos dobles y bordes festoneados. |
| `editorial` | Letras grandes estilo revista y secciones a todo lo ancho. |
| `mosaico` | Cuadrícula de mosaicos redondeados, moderna y dinámica. |
| `carta` | Abre con un sobre y sello de lacre; al tocarlo suena la canción. |

| Temas | |
|---|---|
| `rosa` | Rosa palo: rosa empolvado y oro rosa con ramas de hojas. |
| `oro` | Negro y oro: gala art déco. |
| `salvia` | Verde salvia: salvia y crema con eucalipto. |
| `azul` | Azul acuarela: azul empolvado con flores en acuarela. |
| `lavanda` | Lavanda celestial: lila tornasol con estrellas y luna. |
| `terracota` | Terracota boho: tonos tierra y plumas de pampa. |
| `vino` | Vino y oro: merlot romántico con rosas. |
| `champagne` | Champagne minimal: beige, mucho aire y trazo fino. |
| `esmeralda` | Esmeralda: verde joya con oro y hojas tropicales. |
| `istmo` | Istmo bordado: terciopelo negro con flores bordadas de colores. |

El estilo es `<diseño>-<tema>`, por ejemplo `clasico-rosa`, `editorial-oro` o `carta-istmo`. La página principal del sitio es un **catálogo** con los 50 estilos numerados (Estilo 01 a Estilo 50) y filtros, para que tus clientes elijan.

Las paletas siguen tendencias actuales de papelería para eventos (tonos joya como vino y esmeralda, tonos tierra, arcos, sellos de lacre, acuarela, art déco y estilo tradicional mexicano). Todos los adornos se dibujan con código, así que no dependen de imágenes de nadie.

## Instalarlo en tu Mac

Necesitas Node.js 20.9 o más nuevo (`brew install node`) y, para comprimir canciones y fotos, ffmpeg (`brew install ffmpeg`).

```bash
git clone https://github.com/AlbertoJALJ/invitaciones-digitales.git
cd invitaciones-digitales
npm install
npm run dev
```

Abre http://localhost:3000 para ver el catálogo y los 3 ejemplos.

## Crear la invitación de un cliente

1. Crea el evento a partir de la plantilla:
   ```bash
   npm run nuevo -- julieta-xv clasico-rosa
   ```
   Esto crea `eventos/julieta-xv.json` y la carpeta `public/eventos/julieta-xv/`.
2. Edita `eventos/julieta-xv.json` con los datos del cliente. Cualquier sección que borres simplemente no aparece. Todos los campos están documentados en `src/lib/tipos.ts`.
3. Comprime la foto de portada (y la del salón si hay):
   ```bash
   npm run foto -- ~/Downloads/IMG_1234.jpg julieta-xv portada
   ```
4. Recorta y comprime la canción (ver abajo).
5. Revisa en http://localhost:3000/julieta-xv/ y publica.

La dirección de la invitación es el nombre del archivo: `eventos/julieta-xv.json` → `tusitio.pages.dev/julieta-xv/`.

**Fecha:** usa el formato `2027-07-02T19:00:00-06:00` (el `-06:00` es la hora del centro de México).

**WhatsApp para confirmar:** solo números con lada de país, ej. `529711234567`.

### Pases con nombre

Agrega `?para=...&pases=...` al enlace que mandas a cada invitado:

```
https://tusitio.pages.dev/julieta-xv/?para=Familia%20López&pases=4
```

La invitación mostrará "Esta invitación es para Familia López · 4 lugares" y el formulario de confirmación ya traerá su nombre y el máximo de asistentes.

## La canción, lo más barato posible

En celulares la música solo puede empezar después de un toque, por eso hay botón de play (y en el diseño **carta**, abrir el sobre la inicia).

Comprime la canción a MP3 de 96 kbps: una canción completa queda en 2 a 3 MB.

```bash
# canción completa
npm run cancion -- ~/Downloads/cancion.m4a julieta-xv
# o solo un fragmento: empieza en el segundo 30 y dura 90 segundos
npm run cancion -- ~/Downloads/cancion.m4a julieta-xv 30 90
```

Queda en `public/eventos/julieta-xv/cancion.mp3`, y en el JSON pones `"archivo": "/eventos/julieta-xv/cancion.mp3"`.

**¿Cuándo usar Cloudflare R2?** Cloudflare Pages acepta hasta 20,000 archivos por sitio y 25 MiB por archivo, así que puedes guardar cientos de canciones dentro del mismo proyecto. Si un día quieres sacarlas del repositorio, súbelas a un bucket de Cloudflare R2 (el plan gratis incluye 10 GB al mes y la descarga no se cobra), activa su dominio público y pon esa dirección completa en `"archivo"`.

> Ojo con los derechos: subir canciones comerciales sin licencia puede generar reclamos. La canción de los ejemplos es una melodía original generada por código.

## Publicar gratis en Cloudflare Pages

`npm run build` genera la carpeta `out/` con todo el sitio estático.

**Opción A, conectando GitHub (se publica solo en cada push):**

1. En el panel de Cloudflare: Workers & Pages → Create → Pages → Connect to Git y elige este repositorio.
2. Framework preset: *None*. Build command: `npm run build`. Build output directory: `out`.
3. En Environment variables agrega `NODE_VERSION` = `22` y `NEXT_PUBLIC_SITIO_URL` = la dirección de tu sitio (ej. `https://invitaciones.pages.dev`), para que la vista previa al compartir por WhatsApp salga bien.

**Opción B, subiendo desde tu Mac:**

```bash
npm run build
npx wrangler pages deploy out --project-name invitaciones
```

Después puedes conectar tu propio dominio (ej. `invitaciones.tudominio.com`).

Las invitaciones de clientes llevan `noindex` para que no aparezcan en Google; solo los eventos con `"ejemplo": true` se muestran en tu página principal.

## Publicar en GitHub Pages

El repositorio trae el workflow `.github/workflows/pages.yml`, que compila y publica el sitio en cada push a `main`.

1. Una sola vez, en GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Haz push a `main` (o en la pestaña **Actions** corre "Publicar en GitHub Pages").
3. El sitio queda en `https://albertojalj.github.io/invitaciones-digitales/` y cada invitación en `https://albertojalj.github.io/invitaciones-digitales/<evento>/`.

En una cuenta gratuita de GitHub, Pages solo funciona si el repositorio es **público**, lo que deja a la vista todo el código y los datos de los eventos. Con GitHub Pro sí funciona en un repositorio privado (el sitio publicado igual es público). Si prefieres no hacerlo público, usa Cloudflare Pages, que funciona con repositorios privados.

Como el sitio vive en una subcarpeta, el workflow compila con `NEXT_PUBLIC_BASE_PATH=/invitaciones-digitales`. En el JSON de los eventos sigue escribiendo las rutas como `/eventos/...`; el prefijo se agrega solo.

## Personalizar tu negocio

En `src/lib/config.ts` pon el nombre de tu negocio, tu ciudad y tu WhatsApp de ventas (aparece el botón "Pedir mi invitación" en la página principal y el crédito al pie de cada invitación).

## Agregar más estilos

- **Tema nuevo:** copia un bloque de `src/styles/temas.css` (son solo variables de color, fuentes y adorno) y agrégalo a `TEMAS` en `src/lib/estilos.ts`. Cada tema nuevo suma 5 estilos.
- **Diseño nuevo:** agrégalo a `DISENOS` en `src/lib/estilos.ts`, define el orden de sus secciones en `src/components/Invitacion.tsx` y sus reglas en `src/styles/disenos.css`. Cada diseño nuevo suma 10 estilos.
- **Tipografías:** se cargan en `src/app/fuentes.ts` (Google Fonts, servidas desde tu propio sitio).

## Estructura

```
eventos/                 un .json por evento (los que empiezan con _ se ignoran)
public/eventos/<evento>/ fotos y canción de cada evento
scripts/                 nuevo evento, comprimir canción y foto
src/app/                 páginas: catálogo (/), invitación (/<evento>) y muestras (/muestra/<estilo>)
src/components/          secciones de la invitación, adornos SVG, música, contador, sobre
src/lib/                 estilos, tipos de datos, lectura y validación de eventos
src/styles/              temas.css (10 temas) y disenos.css (5 diseños)
```

Si un archivo de evento tiene un error (estilo que no existe, fecha mal escrita, WhatsApp con símbolos), `npm run build` se detiene y te dice qué archivo y qué campo corregir.
