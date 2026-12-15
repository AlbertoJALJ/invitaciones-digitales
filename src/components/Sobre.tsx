"use client";
// Pantalla de entrada del diseño "Carta": un sobre con sello de lacre.
import { useState } from "react";
import { useMusica } from "./Musica";

export function Sobre({ iniciales, nombres }: { iniciales: string; nombres: string }) {
  const [estado, setEstado] = useState<"cerrado" | "abriendo" | "abierto">("cerrado");
  const { hay, reproducir } = useMusica();

  function abrir() {
    if (estado !== "cerrado") return;
    if (hay) reproducir();
    setEstado("abriendo");
    setTimeout(() => setEstado("abierto"), 1400);
  }

  if (estado === "abierto") return null;
  return (
    <div className={`sobre-pantalla ${estado}`}>
      <button type="button" className="sobre" onClick={abrir} aria-label="Abrir invitación">
        <span className="sobre-carta" />
        <span className="sobre-cuerpo" />
        <span className="sobre-solapa" />
        <span className="sobre-sello">{iniciales}</span>
      </button>
      <p className="sobre-nombres">{nombres}</p>
      <p className="sobre-texto">Toca el sello para abrir</p>
    </div>
  );
}
