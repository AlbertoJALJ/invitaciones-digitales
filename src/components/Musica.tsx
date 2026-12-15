"use client";
// Un solo <audio> para toda la invitación. En celulares el audio solo
// puede empezar después de un toque, por eso hay botón de play
// (y en el diseño "Carta", abrir el sobre también lo inicia).
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

interface Estado {
  hay: boolean;
  sonando: boolean;
  alternar: () => void;
  reproducir: () => void;
}

const Ctx = createContext<Estado>({ hay: false, sonando: false, alternar: () => {}, reproducir: () => {} });

export function useMusica() {
  return useContext(Ctx);
}

export function MusicaProvider({ src, children }: { src?: string; children: ReactNode }) {
  const audio = useRef<HTMLAudioElement | null>(null);
  const [sonando, setSonando] = useState(false);

  const reproducir = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    a.play().then(() => setSonando(true)).catch(() => setSonando(false));
  }, []);

  const alternar = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) reproducir();
    else {
      a.pause();
      setSonando(false);
    }
  }, [reproducir]);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    const fin = () => setSonando(false);
    a.addEventListener("pause", fin);
    return () => a.removeEventListener("pause", fin);
  }, []);

  return (
    <Ctx.Provider value={{ hay: !!src, sonando, alternar, reproducir }}>
      {src && <audio ref={audio} src={src} loop preload="none" />}
      {children}
    </Ctx.Provider>
  );
}

function Icono({ sonando }: { sonando: boolean }) {
  return sonando ? (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
  );
}

export function BotonMusicaFlotante() {
  const { hay, sonando, alternar } = useMusica();
  if (!hay) return null;
  return (
    <button type="button" className={`musica-flotante ${sonando ? "sonando" : ""}`} onClick={alternar} aria-label={sonando ? "Pausar canción" : "Reproducir canción"}>
      <Icono sonando={sonando} />
    </button>
  );
}

export function Reproductor({ titulo, artista }: { titulo?: string; artista?: string }) {
  const { sonando, alternar } = useMusica();
  return (
    <div className={`reproductor ${sonando ? "sonando" : ""}`}>
      <div className="ecualizador" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
      <button type="button" className="reproductor-boton" onClick={alternar} aria-label={sonando ? "Pausar" : "Reproducir"}>
        <Icono sonando={sonando} />
      </button>
      {(titulo || artista) && (
        <p className="reproductor-info">
          {titulo && <strong>{titulo}</strong>}
          {artista && <span>{artista}</span>}
        </p>
      )}
    </div>
  );
}
