"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Flecha } from "@/components/Flecha";
import type { HabitSceneId } from "@/content/about";

export type Costumbre = {
  title: readonly string[];
  corto: string;
  body: string;
  href: string;
  link: string;
  scene: HabitSceneId;
  /** Los de su proyecto. Sin proyecto, el panel se abre en claro. */
  color?: string;
  ink?: string;
};

/**
 * Tres costumbres en tres paneles, y solo uno abierto: a la vez eran tres
 * párrafos y tres dibujos con el mismo peso, y no se leía ninguno.
 *
 * El contenido de los cerrados está puesto pero `inert`: mide siempre lo del
 * panel abierto, así que al abrirse no se recoloca ninguna línea.
 */
export function Costumbres({ items }: { items: Costumbre[] }) {
  const [abierta, setAbierta] = useState(0);
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(espera.current), []);

  const abrir = (i: number) => {
    clearTimeout(espera.current);
    setAbierta(i);
  };

  return (
    <ul className="costumbres">
      {items.map((c, i) => {
        const on = abierta === i;
        return (
          <li
            key={c.corto}
            className="costumbre monta"
            data-on={on || undefined}
            style={c.color ? ({ "--c": c.color, "--k": c.ink } as React.CSSProperties) : undefined}
            onPointerEnter={(e) => {
              // En el móvil van apilados y abrir uno mueve a los demás: solo a petición.
              if (e.pointerType === "touch" || !matchMedia("(min-width: 900px)").matches) return;
              // Para que cruzar el del medio no lo abra de paso.
              clearTimeout(espera.current);
              espera.current = setTimeout(() => setAbierta(i), 110);
            }}
            onPointerLeave={() => clearTimeout(espera.current)}
          >
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`costumbre-${i}`}
                onClick={() => abrir(i)}
              >
                <span className="costumbre-lomo" aria-hidden>
                  {c.corto}
                </span>
                <span className="costumbre-titulo">
                  {c.title.map((linea, n) => (
                    <span key={linea}>
                      {n > 0 && " "}
                      {linea}
                    </span>
                  ))}
                </span>
              </button>
            </h3>
            <div id={`costumbre-${i}`} className="costumbre-cuerpo" inert={!on}>
              <div>
                <div className="costumbre-texto">
                  <p>{c.body}</p>
                  <Link
                    href={c.href}
                    className="btn"
                    transitionTypes={c.color ? ["proyecto"] : undefined}
                  >
                    {c.link}
                    <Flecha />
                  </Link>
                </div>
                <div className="escena" data-escena={c.scene} aria-hidden>
                  {c.scene === "causa" && <Causa />}
                  {c.scene === "fases" && <Fases />}
                  {c.scene === "leer" && <Leer />}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/* Las escenas se escriben como quedan al final: la animación solo cuenta cómo se llega, una vez
   cada vez que se abre su panel. */

/** Se descarta lo que responde y queda la causa. */
function Causa() {
  return (
    <>
      <span>DNS</span>
      <span>Conexión</span>
      <b>Certificado</b>
    </>
  );
}

const ARCHIVOS = ["jsx", "js", "jsx", "jsx", "js", "js", "jsx", "js", "jsx", "js", "jsx", "js"];

/** Los archivos cambian de uno en uno y abajo se puede jugar todo el rato. */
function Fases() {
  return (
    <>
      <span className="fases-red">
        {ARCHIVOS.map((ext, i) => (
          <span key={i} style={{ "--n": i } as React.CSSProperties}>
            .{ext}
            <i>.{ext.replace("js", "ts")}</i>
          </span>
        ))}
      </span>
      <b>Se puede jugar</b>
    </>
  );
}

// Sangría y largo de cada línea, en tantos por ciento.
const LINEAS = [
  [0, 58],
  [8, 44],
  [8, 76],
  [16, 38],
  [16, 62],
  [8, 30],
  [8, 52],
  [0, 14],
] as const;

/** Se leen todas y se cambia una. */
function Leer() {
  return LINEAS.map(([x, w], i) => (
    <span
      key={i}
      data-cambia={i === 4 || undefined}
      style={{ marginLeft: `${x}%`, width: `${w}%`, "--n": i } as React.CSSProperties}
    />
  ));
}
