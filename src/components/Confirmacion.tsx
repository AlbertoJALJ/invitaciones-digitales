"use client";
import { useEffect, useState } from "react";
import { leerPase } from "./Pase";

interface Props {
  whatsapp?: string;
  formulario?: string;
  maxPases?: number;
  evento: string;
}

export function Confirmacion({ whatsapp, formulario, maxPases = 10, evento }: Props) {
  const [nombre, setNombre] = useState("");
  const [asistentes, setAsistentes] = useState(1);
  const [limite, setLimite] = useState(maxPases);
  const [asiste, setAsiste] = useState(true);
  const [nota, setNota] = useState("");

  useEffect(() => {
    const { para, pases } = leerPase();
    if (para) setNombre(para);
    if (pases) {
      setLimite(pases);
      setAsistentes(pases);
    }
  }, []);

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (!whatsapp) return;
    const lineas = asiste
      ? [`¡Hola! Confirmo mi asistencia a ${evento}.`, `Nombre: ${nombre}`, `Asistentes: ${asistentes}`]
      : [`¡Hola! Lamentablemente no podré asistir a ${evento}.`, `Nombre: ${nombre}`];
    if (nota.trim()) lineas.push(`Mensaje: ${nota.trim()}`);
    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(lineas.join("\n"))}`;
    window.open(url, "_blank", "noopener");
  }

  return (
    <div className="confirmacion">
      {whatsapp && (
        <form onSubmit={enviar} className="formulario">
          <label>
            <span>Tu nombre</span>
            <input required value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={80} placeholder="Nombre y apellido" />
          </label>
          <div className="opciones" role="radiogroup" aria-label="¿Asistirás?">
            <button type="button" className={asiste ? "activa" : ""} onClick={() => setAsiste(true)} aria-pressed={asiste}>Asistiré</button>
            <button type="button" className={!asiste ? "activa" : ""} onClick={() => setAsiste(false)} aria-pressed={!asiste}>No podré ir</button>
          </div>
          {asiste && (
            <label>
              <span>Número de asistentes</span>
              <select value={asistentes} onChange={(e) => setAsistentes(Number(e.target.value))}>
                {Array.from({ length: limite }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
          )}
          <label>
            <span>Mensaje (opcional)</span>
            <textarea value={nota} onChange={(e) => setNota(e.target.value)} rows={2} maxLength={300} />
          </label>
          <button type="submit" className="boton boton-principal">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.4.1.6-.1l.8-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.1z" /></svg>
            Confirmar por WhatsApp
          </button>
        </form>
      )}
      {formulario && (
        <a className="boton" href={formulario} target="_blank" rel="noopener noreferrer">
          Confirmar en el formulario
        </a>
      )}
    </div>
  );
}
