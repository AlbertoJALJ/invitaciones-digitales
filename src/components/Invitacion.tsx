// Arma la invitación completa a partir del archivo de datos y el estilo elegido.
// Cada diseño ordena las mismas secciones a su manera; el aspecto lo
// definen src/styles/disenos.css (estructura) y src/styles/temas.css (colores).
import type { ReactNode } from "react";
import type { Evento, Lugar } from "@/lib/tipos";
import type { IdDiseno, TipoAdorno } from "@/lib/estilos";
import { buscarEstilo } from "@/lib/estilos";
import { NEGOCIO } from "@/lib/config";
import { ruta } from "@/lib/ruta";
import {
  enlaceCalendario,
  enlaceMapa,
  formatoHora,
  iniciales,
  nombreDelEvento,
  nombresUnidos,
  partesFecha,
  zona,
} from "@/lib/formato";
import { Esquinas, Rama, Separador } from "./Adorno";
import { BotonMusicaFlotante, MusicaProvider, Reproductor } from "./Musica";
import { Contador } from "./Contador";
import { Pase } from "./Pase";
import { Confirmacion } from "./Confirmacion";
import { Sobre } from "./Sobre";
import { Revelar } from "./Revelar";

type IdSeccion =
  | "portada"
  | "musica"
  | "mensaje"
  | "pase"
  | "contador"
  | "personas"
  | "ceremonia"
  | "recepcion"
  | "vestimenta"
  | "galeria"
  | "sobres"
  | "aviso"
  | "confirmacion"
  | "pie";

const ORDEN: Record<IdDiseno, IdSeccion[]> = {
  clasico: ["portada", "musica", "mensaje", "pase", "contador", "personas", "ceremonia", "recepcion", "vestimenta", "galeria", "sobres", "aviso", "confirmacion", "pie"],
  arco: ["portada", "mensaje", "musica", "contador", "personas", "ceremonia", "recepcion", "vestimenta", "galeria", "sobres", "aviso", "pase", "confirmacion", "pie"],
  editorial: ["portada", "contador", "mensaje", "musica", "ceremonia", "recepcion", "personas", "vestimenta", "galeria", "sobres", "aviso", "pase", "confirmacion", "pie"],
  mosaico: ["portada", "musica", "contador", "mensaje", "personas", "ceremonia", "recepcion", "vestimenta", "sobres", "aviso", "galeria", "pase", "confirmacion", "pie"],
  carta: ["portada", "mensaje", "musica", "personas", "contador", "ceremonia", "recepcion", "vestimenta", "sobres", "aviso", "galeria", "pase", "confirmacion", "pie"],
};

interface PropsTarjeta {
  id: string;
  adorno: TipoAdorno;
  titulo?: ReactNode;
  numero?: number;
  etiqueta?: string;
  children: ReactNode;
}

function Tarjeta({ id, adorno, titulo, numero, etiqueta, children }: PropsTarjeta) {
  return (
    <section id={id} className={`sec sec-${id}`}>
      <div className="tarjeta">
        <Esquinas tipo={adorno} />
        <div className="tarjeta-cuerpo">
          {numero !== undefined && (
            <p className="etiqueta">
              <span>{String(numero).padStart(2, "0")}</span> {etiqueta}
            </p>
          )}
          {titulo && <h2 className="titulo-seccion">{titulo}</h2>}
          <Separador tipo={adorno} />
          {children}
        </div>
      </div>
    </section>
  );
}

function IconoTraje() {
  return (
    <svg viewBox="0 0 48 96" className="icono-vestimenta" aria-hidden="true">
      <path d="M17 6h14l5 10-7 4 3 70H16l3-70-7-4z" className="relleno-texto" />
      <path d="M17 6l7 16 7-16" className="relleno-fondo" />
      <path d="M22 12h4l-1 6h-2z" className="relleno-acento" />
    </svg>
  );
}

function IconoVestido() {
  return (
    <svg viewBox="0 0 60 96" className="icono-vestimenta" aria-hidden="true">
      <path d="M22 4l2 12h12l2-12 3 2-3 16 4 10-6 8 20 52H2l20-52-6-8 4-10-3-16z" className="relleno-primario" />
    </svg>
  );
}

function IconoSobre() {
  return (
    <svg viewBox="0 0 64 48" className="icono-sobre" aria-hidden="true">
      <rect x="2" y="6" width="60" height="40" rx="3" className="relleno-superficie trazo-primario" />
      <path d="M3 8l29 22L61 8" className="trazo-primario sin-relleno" />
      <path d="M32 22s-6-4-6-8a3 3 0 0 1 6-1 3 3 0 0 1 6 1c0 4-6 8-6 8z" className="relleno-primario" />
    </svg>
  );
}

function LugarTarjeta({ lugar, adorno, porDefecto, numero }: { lugar: Lugar; adorno: TipoAdorno; porDefecto: string; numero?: number }) {
  const id = porDefecto === "Recepción" ? "recepcion" : "ceremonia";
  return (
    <Tarjeta id={id} adorno={adorno} titulo={lugar.titulo ?? porDefecto} numero={numero} etiqueta={lugar.titulo ?? porDefecto}>
      {lugar.foto && <img className="lugar-foto" src={ruta(lugar.foto)} alt={lugar.nombre} loading="lazy" />}
      <p className="lugar-nombre">{lugar.nombre}</p>
      <p className="lugar-direccion">{lugar.direccion}</p>
      {lugar.hora && <p className="lugar-hora">{formatoHora(lugar.hora)}</p>}
      <a className="boton" href={enlaceMapa(lugar)} target="_blank" rel="noopener noreferrer">
        Ver mapa
      </a>
    </Tarjeta>
  );
}

export function Invitacion({ evento }: { evento: Evento }) {
  const estilo = buscarEstilo(evento.estilo);
  if (!estilo) throw new Error(`Estilo desconocido: ${evento.estilo}`);
  const { diseno, tema } = estilo;
  const adorno = tema.adorno;
  const tz = zona(evento);
  const f = partesFecha(evento.fecha, tz);
  const nombres = nombresUnidos(evento.nombres);
  const monograma = iniciales(evento.nombres);
  const conFoto = !!evento.portada?.foto;
  let n = 0;
  const num = () => (diseno.id === "editorial" ? ++n : undefined);

  const secciones: Record<IdSeccion, () => ReactNode> = {
    portada: () => (
      <section id="portada" className={`sec sec-portada ${conFoto ? "con-foto" : "sin-foto"}`}>
        <div
          className="portada"
          style={conFoto ? ({ "--foto": `url("${ruta(evento.portada!.foto)}")` } as React.CSSProperties) : undefined}
        >
          <Esquinas tipo={adorno} />
          <Rama tipo={adorno} className="portada-rama" />
          <div className="portada-contenido">
            {!conFoto && (
              <div className="monograma" aria-hidden="true">
                <span>{monograma}</span>
              </div>
            )}
            <p className="portada-titulo">{evento.titulo}</p>
            <h1 className="portada-nombres">
              {evento.nombres.map((nombre, i) => (
                <span key={i} className="portada-nombre">
                  {i > 0 && <span className="y">&amp;</span>}
                  {nombre}
                </span>
              ))}
            </h1>
            <p className="portada-fecha">
              <span>{f.dia}</span>
              <i>·</i>
              <span>{f.mes}</span>
              <i>·</i>
              <span>{f.anio}</span>
            </p>
            {evento.portada?.frase && <p className="portada-frase">{evento.portada.frase}</p>}
          </div>
          <a href="#contenido" className="portada-bajar" aria-label="Ver invitación">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </a>
        </div>
        <span id="contenido" />
      </section>
    ),
    musica: () =>
      evento.cancion && (
        <Tarjeta id="musica" adorno={adorno} titulo="Dale play" numero={num()} etiqueta="Nuestra canción">
          <Reproductor titulo={evento.cancion.titulo} artista={evento.cancion.artista} />
          {evento.cancion.frase && <p className="frase">“{evento.cancion.frase}”</p>}
        </Tarjeta>
      ),
    mensaje: () =>
      evento.mensaje && (
        <Tarjeta id="mensaje" adorno={adorno} numero={num()} etiqueta="Bienvenidos">
          <p className="mensaje-texto">{evento.mensaje.texto}</p>
          {evento.mensaje.firma && <p className="firma">— {evento.mensaje.firma} —</p>}
        </Tarjeta>
      ),
    pase: () => (
      <section id="pase" className="sec sec-pase">
        <Pase>
          <Separador tipo={adorno} />
          <p className="pase-titulo">Esta invitación es para</p>
        </Pase>
      </section>
    ),
    contador: () => (
      <Tarjeta id="contador" adorno={adorno} titulo="Faltan" numero={num()} etiqueta="La cuenta regresiva">
        <p className="contador-fecha">{f.larga}</p>
        <Contador fecha={evento.fecha} />
        <a className="boton boton-discreto" href={enlaceCalendario(evento)} target="_blank" rel="noopener noreferrer">
          Agregar al calendario
        </a>
      </Tarjeta>
    ),
    personas: () =>
      evento.personas?.length ? (
        <Tarjeta id="personas" adorno={adorno} numero={num()} etiqueta="Con la bendición de">
          <div className="personas">
            {evento.personas.map((g) => (
              <div className="grupo" key={g.titulo}>
                <h3 className="grupo-titulo">{g.titulo}</h3>
                {g.nombres.map((nm) => (
                  <p key={nm}>{nm}</p>
                ))}
              </div>
            ))}
          </div>
        </Tarjeta>
      ) : null,
    ceremonia: () =>
      evento.ceremonia && <LugarTarjeta lugar={evento.ceremonia} adorno={adorno} porDefecto="Ceremonia" numero={num()} />,
    recepcion: () =>
      evento.recepcion && <LugarTarjeta lugar={evento.recepcion} adorno={adorno} porDefecto="Recepción" numero={num()} />,
    vestimenta: () =>
      evento.vestimenta && (
        <Tarjeta id="vestimenta" adorno={adorno} titulo="Código de vestimenta" numero={num()} etiqueta="Vestimenta">
          {evento.vestimenta.titulo && <p className="vestimenta-titulo">{evento.vestimenta.titulo}</p>}
          {(evento.vestimenta.ellos || evento.vestimenta.ellas) && (
            <div className="vestimenta">
              {evento.vestimenta.ellos && (
                <div>
                  <IconoTraje />
                  <strong>Ellos</strong>
                  <span>{evento.vestimenta.ellos}</span>
                </div>
              )}
              {evento.vestimenta.ellas && (
                <div>
                  <IconoVestido />
                  <strong>Ellas</strong>
                  <span>{evento.vestimenta.ellas}</span>
                </div>
              )}
            </div>
          )}
          {evento.vestimenta.nota && <p className="nota">{evento.vestimenta.nota}</p>}
        </Tarjeta>
      ),
    galeria: () =>
      evento.galeria?.length ? (
        <Tarjeta id="galeria" adorno={adorno} titulo="Galería" numero={num()} etiqueta="Momentos">
          <div className="galeria">
            {evento.galeria.map((src) => (
              <img key={src} src={ruta(src)} alt="" loading="lazy" />
            ))}
          </div>
        </Tarjeta>
      ) : null,
    sobres: () =>
      evento.sobres && (
        <Tarjeta id="sobres" adorno={adorno} titulo={evento.sobres.titulo ?? "Lluvia de sobres"} numero={num()} etiqueta="Regalos">
          <IconoSobre />
          {evento.sobres.texto && <p>{evento.sobres.texto}</p>}
          {evento.sobres.mesaRegalos?.map((m) => (
            <a key={m.url} className="boton" href={m.url} target="_blank" rel="noopener noreferrer">
              {m.nombre}
            </a>
          ))}
        </Tarjeta>
      ),
    aviso: () =>
      evento.aviso && (
        <Tarjeta id="aviso" adorno={adorno} numero={num()} etiqueta="Aviso">
          <p>{evento.aviso}</p>
        </Tarjeta>
      ),
    confirmacion: () =>
      evento.confirmacion && (
        <Tarjeta id="confirmacion" adorno={adorno} titulo="Confirma tu asistencia" numero={num()} etiqueta="Asistencia">
          {evento.confirmacion.fechaLimite && (
            <p>
              Te agradeceremos confirmar antes del{" "}
              <strong>{partesFecha(`${evento.confirmacion.fechaLimite}T12:00:00`, tz).larga}</strong>
            </p>
          )}
          <Confirmacion
            whatsapp={evento.confirmacion.whatsapp}
            formulario={evento.confirmacion.formulario}
            maxPases={evento.confirmacion.maxPases}
            evento={nombreDelEvento(evento)}
          />
        </Tarjeta>
      ),
    pie: () => (
      <footer className="sec sec-pie">
        <Separador tipo={adorno} />
        <p className="pie-texto">{evento.pie ?? "¡Te esperamos!"}</p>
        <p className="pie-nombres">{nombres}</p>
        {NEGOCIO.credito && (
          <p className="credito">
            Invitación digital por <a href={ruta("/")}>{NEGOCIO.nombre}</a>
          </p>
        )}
      </footer>
    ),
  };

  return (
    <div
      className={`inv tema-${tema.id}`}
      data-diseno={diseno.id}
      data-tema={tema.id}
      data-tipo={evento.tipo}
      data-nombres={evento.nombres.length > 1 ? "pareja" : "uno"}
    >
      <MusicaProvider src={ruta(evento.cancion?.archivo) || undefined}>
        {diseno.id === "carta" && <Sobre iniciales={monograma} nombres={nombres} />}
        <main className="inv-contenido">
          {ORDEN[diseno.id].map((id) => {
            const contenido = secciones[id]();
            return contenido ? <Fragmento key={id}>{contenido}</Fragmento> : null;
          })}
        </main>
        <BotonMusicaFlotante />
        <Revelar />
      </MusicaProvider>
    </div>
  );
}

function Fragmento({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
