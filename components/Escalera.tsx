"use client";

import Link from "next/link";
import { useState } from "react";
import type { Job } from "@/content/experience";

/**
 * Los trabajos, en una escalera: el de abajo es el primero y el último, por hacer. Se tocan los
 * peldaños, como los bloques del stack de cada proyecto, y por debajo son botones de radio.
 *
 * Fueron equipos de un armario, barras a escala y un nombre a todo lo ancho. Ninguno convenció.
 */
export function Escalera({ trabajos }: { trabajos: Job[] }) {
  // Se sube del primero al último.
  const [elegido, setElegido] = useState(trabajos.length - 2);

  return (
    <div className="escalera" style={{ "--peldanos": trabajos.length } as React.CSSProperties}>
      <fieldset>
        <legend className="sr-only">Elige un trabajo</legend>
        <div className="escalera-base">
          {trabajos.map((j, i) => (
            <label
              key={j.company}
              className="peldano"
              data-libre={j.enlace && true}
              style={{ "--i": i } as React.CSSProperties}
            >
              <input
                type="radio"
                name="peldano"
                className="sr-only"
                checked={elegido === i}
                onChange={() => setElegido(i)}
              />
              <span className="peldano-pisa" aria-hidden>
                {j.pisa}
              </span>
              <span className="peldano-cara">{j.company}</span>
              <span className="peldano-canto" aria-hidden />
            </label>
          ))}
        </div>
      </fieldset>
      {/* Todos puestos, uno encima de otro: al cambiar de peldaño la página no se mueve. */}
      <div className="muro-textos">
        {trabajos.map((j, i) => (
          <div key={j.company} data-on={elegido === i || undefined}>
            <h3>{j.company}</h3>
            <p className="escalera-que">
              <b>{j.role}</b>
              {j.dates}
            </p>
            <p>{j.detail}</p>
            {j.enlace && (
              <Link href={j.enlace.href} className="btn">
                {j.enlace.texto}
              </Link>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
