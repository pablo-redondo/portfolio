"use client";

import { useState } from "react";
import type { TechCategory, TechChoice } from "@/content/types";

const GRUPOS: Record<TechCategory, string> = {
  frontend: "Lo que se ve",
  backend: "Lo que hay detrás",
  infra: "Dónde corre",
  tooling: "Lo que lo sujeta",
};

const ORDEN = Object.keys(GRUPOS) as TechCategory[];

/**
 * Las tecnologías de un proyecto y por qué está cada una. Primo del muro de /sobre-mi, y con lo
 * mismo por debajo: botones de radio, que se recorren con las flechas.
 */
export function Piezas({ stack }: { stack: TechChoice[] }) {
  const piezas = ORDEN.flatMap((g) => stack.filter((t) => t.category === g));
  const [elegida, setElegida] = useState(0);

  return (
    <div className="piezas">
      <fieldset>
        <legend className="sr-only">Elige una tecnología</legend>
        {piezas.map((t, i) => (
          <label key={t.name} className="pieza-letra sigue">
            <input
              type="radio"
              name="pieza"
              className="sr-only"
              checked={elegida === i}
              onChange={() => setElegida(i)}
            />
            {t.name}
          </label>
        ))}
      </fieldset>
      <div className="muro-panel monta">
        <div className="muro-textos" aria-live="polite">
          {piezas.map((t, i) => (
            <div key={t.name} data-on={elegida === i || undefined}>
              <p className="d3">{t.name}</p>
              <p className="muro-cuenta">{GRUPOS[t.category]}</p>
              <p>{t.why}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
