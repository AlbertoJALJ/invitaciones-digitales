"use client";
// Hace aparecer suavemente cada sección al hacer scroll.
import { useEffect } from "react";

export function Revelar() {
  useEffect(() => {
    const raiz = document.documentElement;
    const secciones = document.querySelectorAll<HTMLElement>(".inv .sec");
    if (!("IntersectionObserver" in window)) return;
    raiz.classList.add("revelar-activo");
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12 },
    );
    secciones.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return null;
}
