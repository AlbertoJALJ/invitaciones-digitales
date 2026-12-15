"use client";
// Pase personalizado: agrega ?para=Familia%20López&pases=4 al enlace
// que mandas a cada invitado y la invitación mostrará su nombre.
import { useEffect, useState } from "react";

export function leerPase() {
  if (typeof window === "undefined") return { para: "", pases: 0 };
  const q = new URLSearchParams(window.location.search);
  return { para: (q.get("para") || "").slice(0, 80), pases: Math.min(50, Math.max(0, Number(q.get("pases")) || 0)) };
}

export function Pase({ children }: { children?: React.ReactNode }) {
  const [pase, setPase] = useState({ para: "", pases: 0 });
  useEffect(() => setPase(leerPase()), []);
  if (!pase.para) return null;
  return (
    <div className="pase">
      {children}
      <p className="pase-para">{pase.para}</p>
      {pase.pases > 0 && (
        <p className="pase-lugares">
          Hemos reservado <strong>{pase.pases}</strong> {pase.pases === 1 ? "lugar" : "lugares"} en su honor
        </p>
      )}
    </div>
  );
}
