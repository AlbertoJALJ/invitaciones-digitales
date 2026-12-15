// Adornos en SVG generados por código (sin imágenes), coloreados con las
// variables del tema: .o1 / .o2 / .o3 / .o4 usan --orn-1 ... --orn-4.
import type { ReactNode } from "react";
import type { TipoAdorno } from "@/lib/estilos";

// Curva de la rama: de la esquina inferior izquierda hacia arriba a la derecha.
function punto(t: number) {
  const [x0, y0, x1, y1, x2, y2] = [8, 192, 40, 70, 192, 12];
  const u = 1 - t;
  const x = u * u * x0 + 2 * u * t * x1 + t * t * x2;
  const y = u * u * y0 + 2 * u * t * y1 + t * t * y2;
  const dx = 2 * u * (x1 - x0) + 2 * t * (x2 - x1);
  const dy = 2 * u * (y1 - y0) + 2 * t * (y2 - y1);
  const r = (v: number) => Math.round(v * 10) / 10;
  return { x: r(x), y: r(y), a: r((Math.atan2(dy, dx) * 180) / Math.PI) };
}

const TALLO = "M8 192 Q40 70 192 12";

const HOJA = "M0 0C6-7 20-8 30 0C20 8 6 7 0 0Z";
const HOJA_GRANDE = "M0 0C10-15 38-17 52 0C38 17 10 15 0 0Z";

function flor(cx: number, cy: number, r: number, clases: string[], clave: string, petalos = 5) {
  const items: ReactNode[] = [];
  for (let i = 0; i < petalos; i++) {
    const ang = (i * 360) / petalos;
    items.push(
      <ellipse
        key={`${clave}-p${i}`}
        cx={0}
        cy={-r * 0.9}
        rx={r * 0.55}
        ry={r * 0.9}
        className={clases[i % clases.length]}
        transform={`translate(${cx} ${cy}) rotate(${ang})`}
      />,
    );
  }
  items.push(<circle key={`${clave}-c`} cx={cx} cy={cy} r={r * 0.35} className="o2 centro" />);
  return items;
}

function rosa(cx: number, cy: number, r: number, clave: string) {
  const s = r / 8;
  return [
    <circle key={`${clave}-b`} cx={cx} cy={cy} r={r} className="o1" />,
    <path
      key={`${clave}-s`}
      d="M0 0m-2 0a2 2 0 1 1 4 0a4 4 0 1 1-8 0a6 6 0 1 1 12 0a7.5 7.5 0 1 1-15 0"
      className="o2 trazo"
      transform={`translate(${cx} ${cy}) scale(${s})`}
    />,
  ];
}

function destello(cx: number, cy: number, r: number, clave: string, clase = "o2") {
  return (
    <path
      key={clave}
      d="M0-10L2.4-2.4L10 0L2.4 2.4L0 10L-2.4 2.4L-10 0L-2.4-2.4Z"
      className={clase}
      transform={`translate(${cx} ${cy}) scale(${r / 10})`}
    />
  );
}

function hojasEnRama(n: number, forma: string, clase: string, abertura = 48, inicio = 0.1, conVena = true) {
  const items: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const t = inicio + (i * (0.92 - inicio)) / (n - 1);
    const { x, y, a } = punto(t);
    const lado = i % 2 === 0 ? 1 : -1;
    const escala = 1.15 - t * 0.55;
    const tr = `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a + lado * abertura).toFixed(1)}) scale(${escala.toFixed(2)})`;
    items.push(<path key={`h${i}`} d={forma} className={clase} transform={tr} />);
    if (conVena)
      items.push(<path key={`v${i}`} d="M2 0L26 0" className="o2 trazo vena" transform={tr} />);
  }
  return items;
}

function contenidoRama(tipo: TipoAdorno): ReactNode[] {
  switch (tipo) {
    case "hojas":
      return [<path key="t" d={TALLO} className="o2 trazo" />, ...hojasEnRama(11, HOJA, "o1")];
    case "eucalipto": {
      const items: ReactNode[] = [<path key="t" d={TALLO} className="o2 trazo" />];
      for (let i = 0; i < 12; i++) {
        const t = 0.06 + i * 0.075;
        const { x, y, a } = punto(t);
        const lado = i % 2 === 0 ? 1 : -1;
        const rad = ((a + lado * 70) * Math.PI) / 180;
        const r = 11 - t * 5;
        items.push(
          <circle
            key={`e${i}`}
            cx={Math.round((x + Math.cos(rad) * r) * 10) / 10}
            cy={Math.round((y + Math.sin(rad) * r) * 10) / 10}
            r={Math.round(r * 10) / 10}
            className={i % 3 === 0 ? "o3" : "o1"}
          />,
        );
      }
      return items;
    }
    case "tropical":
      return [
        <path key="t" d={TALLO} className="o2 trazo" />,
        ...hojasEnRama(6, HOJA_GRANDE, "o1", 40, 0.12),
        ...hojasEnRama(5, HOJA, "o3", 70, 0.2, false),
      ];
    case "pampas": {
      const items: ReactNode[] = [<path key="t" d={TALLO} className="o2 trazo" />];
      for (let i = 0; i < 7; i++) {
        const t = 0.15 + i * 0.12;
        const { x, y, a } = punto(t);
        const lado = i % 2 === 0 ? 1 : -1;
        const ang = a + lado * 35;
        const plumas: ReactNode[] = [];
        for (let j = 0; j < 14; j++) {
          plumas.push(
            <path key={`p${i}-${j}`} d={`M${j * 3.2} 0l${6 - j * 0.2} ${(j % 2 ? -1 : 1) * (6 - j * 0.3)}`} className="o1 trazo" />,
          );
        }
        items.push(
          <g key={`g${i}`} transform={`translate(${x} ${y}) rotate(${Math.round(ang)}) scale(${(1.1 - t * 0.4).toFixed(2)})`}>
            <path d="M0 0L46 0" className="o2 trazo" />
            {plumas}
          </g>,
        );
      }
      return items;
    }
    case "linea": {
      const items: ReactNode[] = [<path key="t" d={TALLO} className="o2 trazo fino" />];
      for (let i = 0; i < 9; i++) {
        const t = 0.12 + i * 0.1;
        const { x, y, a } = punto(t);
        const lado = i % 2 === 0 ? 1 : -1;
        items.push(
          <path
            key={`l${i}`}
            d={HOJA}
            className="sin-relleno o2 trazo fino"
            transform={`translate(${x} ${y}) rotate(${Math.round(a + lado * 45)}) scale(${(0.9 - t * 0.3).toFixed(2)})`}
          />,
        );
      }
      return items;
    }
    case "acuarela": {
      const items: ReactNode[] = [<path key="t" d={TALLO} className="o2 trazo suave" />, ...hojasEnRama(9, HOJA, "o3 acuarela", 50, 0.1, false)];
      [0.3, 0.62, 0.93].forEach((t, k) => {
        const { x, y } = punto(t);
        items.push(...flor(x, y, 15 - k * 2, ["o1 acuarela", "o4 acuarela"], `f${k}`));
      });
      return items;
    }
    case "rosas": {
      const items: ReactNode[] = [<path key="t" d={TALLO} className="o3 trazo" />, ...hojasEnRama(9, HOJA, "o3", 50, 0.1, false)];
      [0.32, 0.64, 0.94].forEach((t, k) => {
        const { x, y } = punto(t);
        items.push(...rosa(x, y, 15 - k * 2.5, `r${k}`));
      });
      return items;
    }
    case "bordado": {
      const items: ReactNode[] = [<path key="t" d={TALLO} className="o3 trazo puntada" />];
      items.push(...hojasEnRama(8, HOJA, "o3 puntada-relleno", 55, 0.1, false));
      const colores = [["o1", "o4"], ["o2", "o1"], ["o4", "o2"]];
      [0.28, 0.6, 0.92].forEach((t, k) => {
        const { x, y } = punto(t);
        items.push(...flor(x, y, 16 - k * 2, colores[k].map((c) => `${c} puntada-relleno`), `b${k}`, 6));
      });
      return items;
    }
    case "celestial": {
      const items: ReactNode[] = [<path key="t" d={TALLO} className="o1 trazo punteado" />];
      for (let i = 0; i < 9; i++) {
        const t = 0.08 + i * 0.105;
        const { x, y } = punto(t);
        const desv = i % 2 === 0 ? -10 : 12;
        items.push(destello(Math.round(x + desv * 0.4), Math.round(y + desv), Math.round((9 - t * 4) * 10) / 10, `s${i}`, i % 3 === 0 ? "o2" : "o1"));
        items.push(<circle key={`c${i}`} cx={x - desv} cy={y - desv * 0.6} r={1.4} className="o2" />);
      }
      const fin = punto(0.97);
      items.push(
        <path
          key="luna"
          d="M0-14A14 14 0 1 0 0 14A10 10 0 1 1 0-14Z"
          className="o2"
          transform={`translate(${fin.x - 6} ${fin.y + 6}) rotate(-20)`}
        />,
      );
      return items;
    }
    case "deco": {
      const items: ReactNode[] = [];
      [36, 60, 84, 108].forEach((r, i) =>
        items.push(<path key={`a${i}`} d={`M0 ${200 - r}A${r} ${r} 0 0 1 ${r} 200`} className="o1 trazo" />),
      );
      for (let i = 0; i <= 6; i++) {
        const ang = (i * 90) / 6;
        const rad = (ang * Math.PI) / 180;
        items.push(
          <line
            key={`l${i}`}
            x1={Math.round(Math.sin(rad) * 36)}
            y1={Math.round(200 - Math.cos(rad) * 36)}
            x2={Math.round(Math.sin(rad) * 108)}
            y2={Math.round(200 - Math.cos(rad) * 108)}
            className="o2 trazo fino"
          />,
        );
      }
      items.push(<path key="esc" d="M0 70H24V94H48V118H72V142H96V166H120V200" className="o2 trazo fino" />);
      items.push(<path key="d" d="M130 186l8-8 8 8-8 8z" className="o1" />);
      items.push(<path key="d2" d="M8 56l8-8 8 8-8 8z" className="o1" />);
      return items;
    }
  }
}

/** Rama decorativa de esquina (200×200). */
export function Rama({ tipo, className = "" }: { tipo: TipoAdorno; className?: string }) {
  return (
    <svg className={`rama adorno-${tipo} ${className}`} viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      {contenidoRama(tipo)}
    </svg>
  );
}

/** Dos ramas en esquinas opuestas de una tarjeta. */
export function Esquinas({ tipo }: { tipo: TipoAdorno }) {
  return (
    <>
      <Rama tipo={tipo} className="esq esq-sup" />
      <Rama tipo={tipo} className="esq esq-inf" />
    </>
  );
}

function glifo(tipo: TipoAdorno): ReactNode {
  switch (tipo) {
    case "hojas":
      return <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" className="o2" />;
    case "deco":
      return (
        <>
          <path d="M12 2l7 10-7 10-7-10z" className="o1 trazo" />
          <path d="M12 7l3.5 5-3.5 5-3.5-5z" className="o1" />
        </>
      );
    case "eucalipto":
      return (
        <>
          <circle cx="8" cy="12" r="4.5" className="o1" />
          <circle cx="16" cy="12" r="4.5" className="o3" />
        </>
      );
    case "tropical":
      return <path d="M2 12C7 3 17 3 22 12C17 21 7 21 2 12Z M2 12H22" className="o1" />;
    case "acuarela":
      return <g>{flor(12, 12, 6, ["o1 acuarela", "o4 acuarela"], "g")}</g>;
    case "celestial":
      return destello(12, 12, 9, "g");
    case "pampas":
      return (
        <>
          <circle cx="12" cy="12" r="4" className="o2" />
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1="12" y1="5" x2="12" y2="1" className="o1 trazo" transform={`rotate(${i * 45} 12 12)`} />
          ))}
        </>
      );
    case "rosas":
      return <g>{rosa(12, 12, 8, "g")}</g>;
    case "linea":
      return <circle cx="12" cy="12" r="2.5" className="o2" />;
    case "bordado":
      return <g>{flor(12, 12, 6, ["o1 puntada-relleno", "o2 puntada-relleno", "o4 puntada-relleno"], "g", 6)}</g>;
  }
}

/** Separador: línea — adorno — línea. */
export function Separador({ tipo }: { tipo: TipoAdorno }) {
  return (
    <div className="separador" aria-hidden="true">
      <span className="separador-linea" />
      <svg viewBox="0 0 24 24" className={`separador-glifo adorno-${tipo}`}>
        {glifo(tipo)}
      </svg>
      <span className="separador-linea" />
    </div>
  );
}
