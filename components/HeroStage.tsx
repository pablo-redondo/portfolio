"use client";

import { useEffect, useRef, useState } from "react";
import { PatchPanel, type PatchPort } from "@/components/PatchPanel";
import { Shot, esMovil } from "@/components/Shot";

type Ola = { id: number; i: number; x: number; y: number; r: number; sale: boolean };

/**
 * Cuánto hay que quedarse en un puerto para que tiña la portada. Sin esta
 * espera, cruzar el panel con el ratón encadena todos los colores a pantalla
 * completa en menos de un segundo, y eso es un destello.
 *
 * Salir del puerto no la cancela: el panel ya enseña ese proyecto, y con un roce
 * rápido se quedaba él en uno y el fondo en el anterior. Solo la cancela el siguiente.
 */
const ESPERA_MS = 130;

/**
 * La portada entera, que toma el color del proyecto elegido en el panel. El
 * color sale del propio puerto y vuelve a él al irse.
 *
 * El titular y el texto llegan como `children` para que se sigan pintando en
 * el servidor: esto solo pone el fondo, la captura y las variables.
 */
export function HeroStage({ ports, children }: { ports: PatchPort[]; children: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const espera = useRef(0);
  const id = useRef(0);
  const [olas, setOlas] = useState<Ola[]>([]);
  /** Las capturas no se piden hasta que alguien se acerca al panel. */
  const [cerca, setCerca] = useState(false);

  useEffect(() => () => window.clearTimeout(espera.current), []);

  const tenir = (i: number, puerto: HTMLElement) => {
    window.clearTimeout(espera.current);
    setCerca(true);
    espera.current = window.setTimeout(() => {
      const caja = root.current?.getBoundingClientRect();
      if (!caja) return;
      const p = puerto.getBoundingClientRect();
      const x = p.left - caja.left + p.width / 2;
      const y = p.top - caja.top + p.height / 2;
      // Hasta la esquina más lejana: así la velocidad no depende del puerto.
      const r = Math.hypot(Math.max(x, caja.width - x), Math.max(y, caja.height - y));
      const nueva = { id: ++id.current, i, x, y, r, sale: false };
      setOlas((o) => {
        const arriba = o.at(-1);
        return arriba?.i === i && !arriba.sale ? o : [...o.slice(-3), nueva];
      });
    }, ESPERA_MS);
  };

  const destenir = () => {
    window.clearTimeout(espera.current);
    // Sin transición no hay `transitionend` que las retire después.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setOlas([]);
    // Las de debajo se quitan ya: si no, al recogerse la última se verían.
    setOlas((o) => o.slice(-1).map((ola) => ({ ...ola, sale: true })));
  };

  const terminar = (ola: Ola) =>
    setOlas((o) =>
      ola.sale ? o.filter((x) => x.id !== ola.id) : o.slice(o.findIndex((x) => x.id === ola.id)),
    );

  const ultima = olas.at(-1);
  const activa = ultima && !ultima.sale ? ports[ultima.i] : null;

  // La cabecera vive en el layout, fuera de aquí. Con nombres propios y no `--c`: al entrar
  // en un proyecto, la limpieza de esto le quitaba el color que ya se había puesto ella.
  const color = activa?.color;
  const tinta = activa?.ink;
  useEffect(() => {
    const cabecera = document.querySelector<HTMLElement>(".top");
    if (!cabecera || !color || !tinta) return;
    cabecera.style.setProperty("--portada-c", color);
    cabecera.style.setProperty("--portada-k", tinta);
    return () => {
      cabecera.style.removeProperty("--portada-c");
      cabecera.style.removeProperty("--portada-k");
    };
  }, [color, tinta]);

  return (
    <section
      ref={root}
      className="hero"
      data-tinta={activa ? "" : undefined}
      data-hero-ink={activa?.ink === "#ffffff" ? "light" : undefined}
      style={activa ? ({ "--c": activa.color, "--k": activa.ink } as React.CSSProperties) : undefined}
      onPointerEnter={(e) => e.pointerType !== "touch" && setCerca(true)}
      onPointerLeave={(e) => e.pointerType !== "touch" && destenir()}
      onBlur={(e) => {
        // Un toque fuera también quita el foco, y ahí el color sí debe irse. Con el ratón
        // encima no: un clic en cualquier sitio de la portada la dejaba en gris.
        const raton = matchMedia("(hover: hover)").matches && e.currentTarget.matches(":hover");
        if (!raton && !e.currentTarget.contains(e.relatedTarget)) destenir();
      }}
    >
      <div className="hero-olas" aria-hidden>
        {olas.map((ola) => (
          <i
            key={ola.id}
            data-sale={ola.sale || undefined}
            style={
              {
                "--ola": ports[ola.i].color,
                "--x": `${ola.x}px`,
                "--y": `${ola.y}px`,
                "--r": `${ola.r}px`,
              } as React.CSSProperties
            }
            onTransitionEnd={() => terminar(ola)}
          />
        ))}
      </div>
      <div className="hero-shots" aria-hidden>
        {cerca &&
          ports.map((p) => (
            <div
              key={p.slug}
              className="hero-shot"
              data-on={activa?.slug === p.slug || undefined}
              data-movil={esMovil(p.images[0]) || undefined}
            >
              {p.images.map((img) => (
                <Shot
                  key={img.base}
                  image={img}
                  sizes={esMovil(img) ? "12rem" : "(min-width: 1600px) 44rem, 34rem"}
                  decorative
                />
              ))}
            </div>
          ))}
      </div>
      <div className="wrap">
        {children}
        <PatchPanel ports={ports} onElegir={tenir} />
      </div>
    </section>
  );
}
