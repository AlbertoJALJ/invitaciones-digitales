"use client";
import { useState } from "react";
import type { Diseno, Estilo, Tema } from "@/lib/estilos";
import { ruta } from "@/lib/ruta";

export function Catalogo({ estilos, disenos, temas }: { estilos: Estilo[]; disenos: Diseno[]; temas: Tema[] }) {
  const [diseno, setDiseno] = useState<string>("todos");
  const [tema, setTema] = useState<string>("todos");
  const visibles = estilos.filter((e) => (diseno === "todos" || e.diseno.id === diseno) && (tema === "todos" || e.tema.id === tema));

  return (
    <div className="catalogo">
      <div className="filtros">
        <div className="filtro">
          <span>Diseño</span>
          <button className={diseno === "todos" ? "activo" : ""} onClick={() => setDiseno("todos")}>Todos</button>
          {disenos.map((d) => (
            <button key={d.id} className={diseno === d.id ? "activo" : ""} onClick={() => setDiseno(d.id)} title={d.descripcion}>
              {d.nombre}
            </button>
          ))}
        </div>
        <div className="filtro">
          <span>Tema</span>
          <button className={tema === "todos" ? "activo" : ""} onClick={() => setTema("todos")}>Todos</button>
          {temas.map((t) => (
            <button key={t.id} className={tema === t.id ? "activo" : ""} onClick={() => setTema(t.id)} title={t.descripcion}>
              <i className="muestra-color" style={{ background: `linear-gradient(135deg, ${t.colores.join(", ")})` }} />
              {t.nombre}
            </button>
          ))}
        </div>
      </div>
      <p className="conteo">{visibles.length} estilos</p>
      <ul className="rejilla">
        {visibles.map((e) => (
          <li key={e.id} className="ficha">
            <a href={ruta(`/muestra/${e.id}/`)} target="_blank" rel="noopener" className="telefono" aria-label={`Ver estilo ${e.numero}`}>
              <iframe src={ruta(`/muestra/${e.id}/`)} loading="lazy" tabIndex={-1} title={`Estilo ${e.numero}`} />
            </a>
            <div className="ficha-info">
              <span className="ficha-numero">Estilo {String(e.numero).padStart(2, "0")}</span>
              <strong>{e.diseno.nombre} · {e.tema.nombre}</strong>
              <code>{e.id}</code>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
