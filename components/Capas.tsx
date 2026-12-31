"use client";

import { useState } from "react";
import type { ProjectImage, TechCategory, TechChoice } from "@/content/types";

const CAPAS: { id: TechCategory; title: string }[] = [
  { id: "frontend", title: "Lo que se ve" },
  { id: "backend", title: "Lo que hay detrás" },
  { id: "infra", title: "Dónde corre" },
  { id: "tooling", title: "Lo que lo sujeta" },
];

/**
 * El stack, que en inglés es una pila: la aplicación en bloques, con su pantalla encima y debajo lo
 * que la sostiene. Se tocan los bloques, que son botones de radio: con el teclado se recorren con
 * las flechas. Los nombres van en el canto, así se leen todos sin tocar nada.
 */
export function Capas({ stack, image }: { stack: TechChoice[]; image: ProjectImage }) {
  const capas = CAPAS.map((c) => ({ ...c, piezas: stack.filter((t) => t.category === c.id) })).filter(
    (c) => c.piezas.length > 0,
  );
  const [elegida, setElegida] = useState(0);

  return (
    <div className="capas" style={{ "--capas": capas.length } as React.CSSProperties}>
      <fieldset>
        <legend className="sr-only">Elige una capa</legend>
        <div className="capas-pila">
          {capas.map((c, i) => (
            <label
              key={c.id}
              className="capa"
              style={{ "--i": capas.length - 1 - i } as React.CSSProperties}
            >
              <input
                type="radio"
                name="capa"
                className="sr-only"
                checked={elegida === i}
                onChange={() => setElegida(i)}
              />
              <span className="capa-tapa" aria-hidden>
                {i === 0 && (
                  // eslint-disable-next-line @next/next/no-img-element -- ver Shot.
                  <img
                    src={`${image.base}-${image.widths[0]}.webp?v=${process.env.VERSION_CAPTURAS}`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </span>
              <span className="capa-lado">{c.title}</span>
              <span className="capa-lado" data-der aria-hidden>
                <span>{c.piezas.map((t) => t.name).join(", ")}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {/* Todas puestas, una encima de otra: al cambiar de capa la página no se mueve. */}
      <div className="muro-textos">
        {capas.map((c, i) => (
          <div key={c.id} data-on={elegida === i || undefined}>
            <h3>{c.title}</h3>
            <dl>
              {c.piezas.map((t) => (
                <div key={t.name}>
                  <dt>{t.name}</dt>
                  <dd>{t.why}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
}
