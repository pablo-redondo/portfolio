"use client";

import Link from "next/link";
import { useRef, useState } from "react";

type Tecnologia = { name: string; corto: string; why: string; en: string[] };
type Proyecto = { slug: string; title: string; frase: string; color: string; ink: string; logo: string };

/**
 * El stack como un muro de letras: la anchura de cada palabra es en cuántos
 * proyectos la uso. Al elegir una, el panel dice por qué y enciende esos
 * proyectos; al señalar un proyecto, se marcan las suyas.
 *
 * Son botones de radio de verdad: una sola parada del tabulador y las flechas
 * para recorrerlas, sin escribir nada.
 */
export function Muro({
  tecnologias,
  proyectos,
}: {
  tecnologias: Tecnologia[];
  proyectos: Proyecto[];
}) {
  const [elegida, setElegida] = useState(0);
  const [senalado, setSenalado] = useState<string | null>(null);

  // Lo justo para que ir hacia el panel cruzando palabras no las vaya eligiendo.
  const espera = useRef<ReturnType<typeof setTimeout>>(undefined);

  const proyecto = proyectos.find((p) => p.slug === senalado);
  const encendidos = proyecto ? [proyecto.slug] : tecnologias[elegida].en;

  return (
    <div className="muro-marco">
      <fieldset
        className="muro"
        data-proyecto={proyecto ? "" : undefined}
        style={
          {
            // La primera es la que más uso: con ella se miden las demás.
            "--tope": tecnologias[0].en.length,
            ...(proyecto && { "--c": proyecto.color, "--k": proyecto.ink }),
          } as React.CSSProperties
        }
      >
        <legend className="sr-only">Elige una tecnología</legend>
        {tecnologias.map((t, i) => (
          <label
            key={t.name}
            className="muro-letra"
            data-t={t.corto}
            data-suya={(proyecto && t.en.includes(proyecto.slug)) || undefined}
            style={{ "--n": t.en.length, "--i": i } as React.CSSProperties}
            onPointerEnter={(e) => {
              if (e.pointerType === "touch") return;
              espera.current = setTimeout(() => setElegida(i), 90);
            }}
            onPointerLeave={() => clearTimeout(espera.current)}
          >
            <input
              type="radio"
              name="tecnologia"
              className="sr-only"
              checked={elegida === i}
              onChange={() => setElegida(i)}
            />
            <span>{t.corto}</span>
            <span className="sr-only">
              , en {t.en.length} de {proyectos.length} proyectos
            </span>
          </label>
        ))}
      </fieldset>

      <div className="muro-panel monta">
        {/* Todos los textos están puestos, uno encima de otro: el panel mide siempre lo del más largo. */}
        <div className="muro-textos" aria-live="polite">
          {tecnologias.map((t, i) => (
            <div key={t.name} data-on={(!proyecto && elegida === i) || undefined}>
              <p className="d3">{t.name}</p>
              <p className="muro-cuenta">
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
              <p className="muro-cuenta">
                Usa {tecnologias.filter((t) => t.en.includes(p.slug)).length} de estas{" "}
                {tecnologias.length}
              </p>
              <p>{p.frase}</p>
            </div>
          ))}
        </div>
        <ul className="muro-logos">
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
    </div>
  );
}
