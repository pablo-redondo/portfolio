"use client";

import Link from "next/link";
import { useState } from "react";
import type { Job } from "@/content/experience";

/** Lo que va donde iría la foto: con qué trabajaba en cada sitio. Formas planas, como los logotipos. */
const FOTOS: Record<Job["foto"], React.ReactNode> = {
  router: (
    <>
      <path d="M34 20h6v34h-6zM80 20h6v34h-6z" className="foto-2" />
      <rect x="20" y="50" width="80" height="26" rx="5" />
      <path d="M29 59h9v8h-9zM42 59h9v8h-9zM55 59h9v8h-9z" className="foto-0" />
      <circle cx="86" cy="63" r="4" className="foto-0" />
    </>
  ),
  tienda: (
    <>
      <rect x="22" y="18" width="76" height="58" rx="5" className="foto-2" />
      <path d="M50 52h20v24H50z" className="foto-0" />
      <path d="M22 28h76v9a9.5 9.5 0 0 1-19 0 9.5 9.5 0 0 1-19 0 9.5 9.5 0 0 1-19 0 9.5 9.5 0 0 1-19 0z" />
    </>
  ),
  codigo: (
    <>
      <rect x="20" y="17" width="80" height="58" rx="5" className="foto-2" />
      <path d="M20 22a5 5 0 0 1 5-5h70a5 5 0 0 1 5 5v7H20z" />
      <path d="M51 39 39 51l12 12M69 39l12 12-12 12" className="foto-raya" />
    </>
  ),
  cascos: (
    <>
      <path d="M32 58V46a28 28 0 0 1 56 0v12" className="foto-raya foto-raya-1" />
      <rect x="24" y="46" width="17" height="25" rx="6" />
      <rect x="79" y="46" width="17" height="25" rx="6" />
      <path d="M88 70v2a8 8 0 0 1-8 8H67" className="foto-raya foto-raya-1" />
      <rect x="55" y="75" width="15" height="10" rx="5" className="foto-2" />
    </>
  ),
  hueco: (
    <>
      <circle cx="60" cy="36" r="14" className="foto-raya foto-hueca" />
      <path d="M32 80c2-17 13-24 28-24s26 7 28 24" className="foto-raya foto-hueca" />
    </>
  ),
};

function Frente({ job }: { job: Job }) {
  return (
    <>
      <svg viewBox="0 0 120 90" className="acredita-foto" aria-hidden>
        {FOTOS[job.foto]}
      </svg>
      <h3>{job.company}</h3>
      <p>{job.role}</p>
      <p className="acredita-fechas">{job.dates}</p>
    </>
  );
}

/**
 * Los trabajos, en las acreditaciones que llevas colgadas en cada uno. Al pasar por encima se
 * balancean hacia donde las empujas y al tocarlas se dan la vuelta. La última, sin foto: la que busco.
 *
 * Fueron equipos de un armario, barras a escala, un nombre a todo lo ancho y una escalera en 3D.
 */
export function Acreditaciones({ trabajos }: { trabajos: Job[] }) {
  const [vueltas, setVueltas] = useState<ReadonlySet<number>>(new Set());

  const girar = (i: number) =>
    setVueltas((v) => {
      const n = new Set(v);
      if (!n.delete(i)) n.add(i);
      return n;
    });

  const empujar = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    // Si ya se mueve, se deja: empezar otra vez la haría saltar al centro.
    if (el.dataset.mece) return;
    el.style.setProperty("--hacia", e.movementX < 0 ? "1" : "-1");
    el.dataset.mece = "si";
  };

  return (
    <ul className="acreditaciones">
      {trabajos.map((j, i) => (
        <li
          key={j.company}
          className="acredita"
          data-actual={j.actual || undefined}
          data-libre={j.enlace && true}
          style={{ "--i": i } as React.CSSProperties}
        >
          <div className="acredita-cuelga">
            <div
              className="acredita-mece"
              onPointerEnter={empujar}
              onAnimationEnd={(e) => {
                if (e.target === e.currentTarget) delete e.currentTarget.dataset.mece;
              }}
            >
              <svg viewBox="0 0 60 100" preserveAspectRatio="none" className="acredita-cinta" aria-hidden>
                <path d="M46 0h14L37 100H23z" className="cinta-detras" />
                <path d="M0 0h14l23 100H23z" />
              </svg>
              <i className="acredita-pinza" aria-hidden />
              {j.enlace ? (
                <Link href={j.enlace.href} className="acredita-tarjeta acredita-cara">
                  <Frente job={j} />
                  <span className="acredita-ir">{j.enlace.texto}</span>
                </Link>
              ) : (
                <div className="acredita-tarjeta" data-vuelta={vueltas.has(i) || undefined}>
                  <div className="acredita-cara">
                    <Frente job={j} />
                  </div>
                  <div className="acredita-cara acredita-dorso">
                    <b>{j.company}</b>
                    <p>{j.detail}</p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={vueltas.has(i)}
                    aria-label={`Dar la vuelta a la acreditación de ${j.company}`}
                    onClick={() => girar(i)}
                  />
                </div>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
