"use client";

import Link from "next/link";
import { useState } from "react";
import { Flecha } from "@/components/Flecha";

type Letrero = {
  sale: readonly [string, string];
  anchos: readonly [number, number, number];
};

export type Opcion = Letrero & {
  tecla: string;
  title: string;
  body: string;
  href: string;
  link: string;
  /** Los de su proyecto. Sin proyecto, la pantalla se pone en claro. */
  color?: string;
  ink?: string;
};

/**
 * Una web no responde y hay tres teclas. Las tres costumbres se contaban en paneles, y había que
 * creérselas; aquí primero eliges tú y luego ves en qué acaba.
 *
 * Todo está puesto desde el principio, una cosa encima de otra: la pantalla mide siempre lo de
 * la respuesta más larga y al pulsar no se mueve nada de sitio.
 */
export function Averia({
  antes,
  opciones,
}: {
  antes: Letrero;
  opciones: Opcion[];
}) {
  const [elegida, setElegida] = useState<number>();
  const opcion = elegida === undefined ? undefined : opciones[elegida];

  return (
    <div
      className="averia monta"
      style={
        opcion
          ? ({
              "--c": opcion.color ?? "var(--paper)",
              "--k": opcion.ink ?? "var(--ink)",
            } as React.CSSProperties)
          : undefined
      }
      data-elegida={elegida}
    >
      <div className="averia-pantalla" aria-live="polite">
        <div className="averia-olas" aria-hidden>
          {opciones.map((o, i) => (
            <i
              key={o.tecla}
              data-on={elegida === i || undefined}
              style={{ background: o.color ?? "var(--paper)", "--n": i } as React.CSSProperties}
            />
          ))}
        </div>

        <div className="averia-letras">
          {[antes, ...opciones].map(({ sale, anchos }, i) => {
            const on = (elegida ?? -1) === i - 1;
            const [uno, a, b] = anchos.map((n) => `${n}%`);
            return (
              <p
                key={i}
                data-on={on || undefined}
                aria-hidden={!on}
                style={{ "--uno": uno } as React.CSSProperties}
              >
                <span style={{ "--dos": a } as React.CSSProperties}>{sale[0]}</span>{" "}
                <span style={{ "--dos": b } as React.CSSProperties}>{sale[1]}</span>
              </p>
            );
          })}
        </div>

        <div className="averia-dice">
          <p data-on={!opcion || undefined} inert={!!opcion}>
            ¿Qué harías tú?
          </p>
          {opciones.map((o, i) => (
            <div
              key={o.tecla}
              data-on={elegida === i || undefined}
              inert={elegida !== i}
            >
              <h3>{o.title}</h3>
              <div>
                <p>{o.body}</p>
                <Link
                  href={o.href}
                  className="btn"
                  transitionTypes={o.color ? ["proyecto"] : undefined}
                >
                  {o.link}
                  <Flecha />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="averia-teclas" role="group" aria-label="Qué harías tú">
        {opciones.map((o, i) => (
          <button
            key={o.tecla}
            type="button"
            aria-pressed={elegida === i}
            onClick={() => setElegida(i)}
          >
            {o.tecla}
          </button>
        ))}
      </div>
    </div>
  );
}
