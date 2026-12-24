"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { Flecha } from "@/components/Flecha";
import { DIBUJOS, escudo, PALETAS, SILUETA } from "@/content/escudo";

const PISTA = "Escribe aquí";
/** Mientras no hay nombre, los colores de la página: los del club son la respuesta. */
const EN_BLANCO = {
  base: "#17191a",
  acento: "#ffc917",
  dibujo: DIBUJOS[2],
  iniciales: "?",
};
/** Lo que se espera a teñir el bloque: a cada letra, escribir era una ráfaga de colores. */
const ESPERA_MS = 220;

/**
 * El ejemplo de «La IA escribe, yo decido»: los escudos de Carrera de Voleibol,
 * para probarlos. Empieza vacío, en los colores de la página, y al escribir se
 * tiñe con los del club, igual que el juego al fichar.
 */
export function Escudos() {
  const [texto, setTexto] = useState("");
  const [tinte, setTinte] = useState("");
  const nombre = texto.trim();
  const campo = useId();

  useEffect(() => {
    const t = window.setTimeout(() => setTinte(nombre), ESPERA_MS);
    return () => window.clearTimeout(t);
  }, [nombre]);

  const actual = nombre ? escudo(nombre) : null;
  const fondo = tinte ? escudo(tinte) : EN_BLANCO;

  return (
    <div
      className="escudos monta"
      style={{ "--base": fondo.base, "--acento": fondo.acento } as React.CSSProperties}
    >
      <div className="escudos-texto">
        <label htmlFor={campo} className="d3">
          Escribe un nombre y sale su escudo
        </label>
        <div className="escudos-campo">
          <input
            id={campo}
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onFocus={(e) => e.target.select()}
            placeholder={PISTA}
            maxLength={28}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="done"
            style={{ "--n": Math.max(texto.length || PISTA.length, 9) } as React.CSSProperties}
          />
        </div>
        <p>
          En Carrera de Voleibol no quise ni un logo real. Los 143 clubes llevan un escudo que
          dibuja el código: convierte el nombre en un número, y el número elige los colores y el
          dibujo.
        </p>
      </div>

      <div className="escudos-pieza">
        <Escudo key={actual?.numero} nombre={nombre} />
        <dl>
          <div>
            <dt>Número</dt>
            <dd>{actual?.numero ?? "?"}</dd>
          </div>
          <div>
            <dt>Colores</dt>
            <dd>
              {actual ? actual.paleta + 1 : "?"} de {PALETAS.length}
            </dd>
          </div>
          <div>
            <dt>Dibujo</dt>
            <dd>{actual?.dibujo.nombre ?? "?"}</dd>
          </div>
        </dl>
      </div>

      <div className="escudos-enlaces">
        <Link href="/proyectos/carrera-volei" className="salto">
          Ver Carrera de Voleibol
          <Flecha />
        </Link>
        <Link href="/sobre-mi#workflow-ia" className="salto">
          Ver cómo reviso el código
          <Flecha />
        </Link>
      </div>
    </div>
  );
}

function Escudo({ nombre }: { nombre: string }) {
  const { base, acento, dibujo, iniciales } = nombre ? escudo(nombre) : EN_BLANCO;
  const id = useId();

  return (
    <svg viewBox="0 0 100 112" role="img" aria-label={nombre ? `Escudo de ${nombre}` : "Escudo en blanco"}>
      <defs>
        <clipPath id={`${id}c`}>
          <path d={SILUETA} />
        </clipPath>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity=".26" />
          <stop offset="46%" stopColor="#fff" stopOpacity=".03" />
          <stop offset="100%" stopColor="#000" stopOpacity=".32" />
        </linearGradient>
      </defs>
      <g clipPath={`url(#${id}c)`}>
        <rect width="100" height="112" fill={base} />
        <path d={dibujo.d} fill={acento} opacity={dibujo.opacidad} />
        <rect y="55" width="100" height="34" fill="#0b1018" opacity=".72" />
        <rect width="100" height="112" fill={`url(#${id}b)`} />
      </g>
      <path d={SILUETA} fill="none" stroke="#fff" strokeWidth="3.4" />
      <circle cx="50" cy="32" r="11" fill="#f4f8fc" opacity=".95" />
      <g stroke={base} strokeWidth="2.1" fill="none" strokeLinecap="round">
        <path d="M50 21c-5 5-7 11-6 18" />
        <path d="M61 30c-5-1-12 1-17 6" />
        <path d="M55 42c-1-6 1-12 6-16" />
      </g>
      <text x="50" y="80.5" textAnchor="middle" fill="#fff" fontSize="25" fontWeight="800">
        {iniciales}
      </text>
    </svg>
  );
}
