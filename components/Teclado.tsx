"use client";

import Link from "next/link";
import { useState } from "react";

type Tecnologia = {
  name: string;
  corto: string;
  why: string;
  en: string[];
  movil: number;
  ancho: number;
};
type Proyecto = { slug: string; title: string; frase: string; color: string; ink: string; logo: string };

/**
 * El stack como un teclado: cada tecla es tan ancha como proyectos la usan, y la que está en todos
 * es la barra espaciadora. Al pulsar una, la pantalla dice por qué y enciende esos proyectos; al
 * señalar un proyecto, se iluminan sus teclas de su color.
 *
 * Son botones de radio de verdad: una sola parada del tabulador y las flechas para recorrerlas.
 */
export function Teclado({
  tecnologias,
  proyectos,
}: {
  tecnologias: Tecnologia[];
  proyectos: Proyecto[];
}) {
  const [pulsada, setPulsada] = useState(() =>
    tecnologias.findIndex((t) => t.en.length === proyectos.length),
  );
  const [senalado, setSenalado] = useState<string | null>(null);

  const proyecto = proyectos.find((p) => p.slug === senalado);
  const encendidos = proyecto ? [proyecto.slug] : (tecnologias[pulsada]?.en ?? []);

  return (
    <div className="teclado">
      <div className="teclado-pantalla">
        {/* Todos los textos están puestos, uno encima de otro: la pantalla mide siempre lo del más largo. */}
        <div className="apilados" aria-live="polite">
          {tecnologias.map((t, i) => (
            <div key={t.name} data-on={(!proyecto && pulsada === i) || undefined}>
              <p className="d3">{t.name}</p>
              <p className="teclado-cuenta">
                {t.en.length === proyectos.length
                  ? `En los ${proyectos.length} proyectos`
                  : `En ${t.en.length} de ${proyectos.length} proyectos`}
              </p>
              <p>{t.why}</p>
            </div>
          ))}
          {proyectos.map((p) => (
            <div key={p.slug} data-on={proyecto === p || undefined}>
              <p className="d3">{p.title}</p>
              <p className="teclado-cuenta">
                Usa {tecnologias.filter((t) => t.en.includes(p.slug)).length} de estas{" "}
                {tecnologias.length}
              </p>
              <p>{p.frase}</p>
            </div>
          ))}
        </div>
        <ul className="teclado-logos">
          {proyectos.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/proyectos/${p.slug}`}
                transitionTypes={["proyecto"]}
                aria-label={p.title}
                data-on={encendidos.includes(p.slug) || undefined}
                onPointerEnter={(e) => e.pointerType !== "touch" && setSenalado(p.slug)}
                onPointerLeave={() => setSenalado(null)}
                onFocus={() => setSenalado(p.slug)}
                onBlur={() => setSenalado(null)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- es un SVG en línea: no hay nada que optimizar. */}
                <img src={p.logo} alt="" width={64} height={64} />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <fieldset
        className="teclas"
        style={
          proyecto && ({ "--c": proyecto.color, "--k": proyecto.ink } as React.CSSProperties)
        }
      >
        <legend className="sr-only">Elige una tecnología</legend>
        {tecnologias.map((t, i) => (
          <label
            key={t.name}
            className="tecla"
            data-suya={(proyecto && t.en.includes(proyecto.slug)) || undefined}
            data-otra={(proyecto && !t.en.includes(proyecto.slug)) || undefined}
            style={
              {
                "--n": t.en.length,
                "--i": i,
                "--movil": t.movil,
                "--ancho": t.ancho,
              } as React.CSSProperties
            }
          >
            <input
              type="radio"
              name="tecnologia"
              className="sr-only"
              checked={pulsada === i}
              onChange={() => setPulsada(i)}
            />
            <span className="tecla-tapa">{t.corto}</span>
            <span className="sr-only">
              , en {t.en.length} de {proyectos.length} proyectos
            </span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
