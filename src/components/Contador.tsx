"use client";
import { useEffect, useState } from "react";

function restante(objetivo: number) {
  const ms = Math.max(0, objetivo - Date.now());
  return {
    ms,
    dias: Math.floor(ms / 86_400_000),
    horas: Math.floor((ms / 3_600_000) % 24),
    minutos: Math.floor((ms / 60_000) % 60),
    segundos: Math.floor((ms / 1000) % 60),
  };
}

export function Contador({ fecha }: { fecha: string }) {
  const objetivo = new Date(fecha).getTime();
  const [r, setR] = useState<ReturnType<typeof restante> | null>(null);

  useEffect(() => {
    setR(restante(objetivo));
    const id = setInterval(() => setR(restante(objetivo)), 1000);
    return () => clearInterval(id);
  }, [objetivo]);

  if (r && r.ms === 0) return <p className="contador-fin">¡Llegó el gran día!</p>;

  const celdas: [string, number | undefined][] = [
    ["Días", r?.dias],
    ["Horas", r?.horas],
    ["Min", r?.minutos],
    ["Seg", r?.segundos],
  ];
  return (
    <div className="contador" role="timer">
      {celdas.map(([etiqueta, valor]) => (
        <div className="contador-celda" key={etiqueta}>
          <span className="contador-numero">{valor === undefined ? "--" : String(valor).padStart(2, "0")}</span>
          <span className="contador-etiqueta">{etiqueta}</span>
        </div>
      ))}
    </div>
  );
}
