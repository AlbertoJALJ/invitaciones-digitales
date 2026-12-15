import { Catalogo } from "@/components/Catalogo";
import { Rama } from "@/components/Adorno";
import { DISENOS, ESTILOS, TEMAS } from "@/lib/estilos";
import { todosLosEventos } from "@/lib/eventos";
import { NEGOCIO } from "@/lib/config";
import { ruta } from "@/lib/ruta";
import { enlaceWhatsapp, nombresUnidos } from "@/lib/formato";

const INCLUYE = [
  "Portada con foto",
  "Canción favorita",
  "Cuenta regresiva",
  "Botones a Google Maps",
  "Código de vestimenta",
  "Lluvia de sobres y mesa de regalos",
  "Pases con el nombre de cada invitado",
  "Confirmación por WhatsApp",
];

export default function Inicio() {
  const ejemplos = todosLosEventos().filter((e) => e.ejemplo);
  return (
    <div className="inicio tema-rosa">
      <header className="inicio-hero">
        <Rama tipo="hojas" className="hero-rama hero-rama-a" />
        <Rama tipo="hojas" className="hero-rama hero-rama-b" />
        <p className="hero-sup">Invitaciones</p>
        <h1>Digitales</h1>
        <p className="hero-lema">{NEGOCIO.lema}</p>
        <p className="hero-texto">
          XV años, bodas, bautizos, cumpleaños y eventos especiales. 100% digital, fácil de compartir por WhatsApp o redes sociales.
        </p>
        <ul className="incluye">
          {INCLUYE.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
        <div className="hero-botones">
          <a className="boton boton-principal" href="#catalogo">Ver los {ESTILOS.length} estilos</a>
          {NEGOCIO.whatsapp && (
            <a className="boton" href={enlaceWhatsapp(NEGOCIO.whatsapp, "¡Hola! Me interesa una invitación digital.")} target="_blank" rel="noopener noreferrer">
              Pedir mi invitación
            </a>
          )}
        </div>
      </header>

      {ejemplos.length > 0 && (
        <section className="inicio-seccion">
          <h2>Ejemplos completos</h2>
          <ul className="ejemplos">
            {ejemplos.map((e) => (
              <li key={e.slug}>
                <a href={ruta(`/${e.slug}/`)}>
                  <strong>{nombresUnidos(e.nombres)}</strong>
                  <span>{e.titulo}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="inicio-seccion" id="catalogo">
        <h2>Catálogo de estilos</h2>
        <p className="inicio-nota">
          {DISENOS.length} diseños × {TEMAS.length} temas = {ESTILOS.length} estilos. Toca cualquiera para verlo completo.
        </p>
        <Catalogo estilos={ESTILOS} disenos={DISENOS} temas={TEMAS} />
      </section>

      <footer className="inicio-pie">
        {NEGOCIO.nombre} · {NEGOCIO.ciudad}
      </footer>
    </div>
  );
}
