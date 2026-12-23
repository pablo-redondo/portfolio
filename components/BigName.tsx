"use client";

import { useEffect, useRef } from "react";

const PALABRAS = ["Pablo", "Redondo"];
/** Anchura en reposo y cuánto se abre la letra que tienes debajo del ratón. */
const REPOSO = 94;
const ABRE = 46;

/**
 * El nombre a todo lo ancho. La letra que señalas se ensancha y las demás le
 * hacen sitio: es el eje de anchura de Archivo, el mismo que separa titulares
 * de etiquetas en toda la web, movido a mano.
 */
export function BigName() {
  const root = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const filas = [...el.querySelectorAll<HTMLElement>("[data-palabra]")].map((f) =>
      [...f.querySelectorAll<HTMLElement>("i")].map((letra) => ({ letra, x: REPOSO, v: 0 })),
    );
    let foco: number | null = null;
    let ola = -1;
    let raf = 0;

    const paso = () => {
      if (ola >= 0) {
        ola += 0.013;
        foco = -0.15 + ola * 1.3;
        if (ola >= 1) {
          ola = -1;
          foco = null;
        }
      }
      const caja = el.getBoundingClientRect();
      // En una línea, las dos palabras se reparten el mismo ancho.
      const enLinea = filas[0][0].letra.offsetTop === filas[1][0].letra.offsetTop;
      let energia = 0;
      for (const grupo of enLinea ? [filas.flat()] : filas) {
        const cerca = grupo.map(({ letra }) => {
          if (foco === null) return 0;
          const r = letra.getBoundingClientRect();
          const d = (r.left + r.width / 2 - caja.left) / caja.width - foco;
          return Math.exp(-((d / (enLinea ? 0.1 : 0.17)) ** 2));
        });
        // Restar la media deja el ancho total igual: lo que gana una lo ceden las otras.
        const media = cerca.reduce((a, b) => a + b, 0) / grupo.length;
        grupo.forEach((l, i) => {
          const meta = Math.max(62, Math.min(125, REPOSO + ABRE * (cerca[i] - media)));
          l.v = (l.v + (meta - l.x) * 0.09) * 0.74;
          l.x += l.v;
          energia += Math.abs(l.v) + Math.abs(meta - l.x) * 0.1;
        });
      }
      // Se escribe después de medir todas: alternarlo recalcularía la página doce veces.
      for (const l of filas.flat()) l.letra.style.fontStretch = `${l.x.toFixed(1)}%`;
      raf = energia > 0.05 || ola >= 0 ? requestAnimationFrame(paso) : 0;
    };
    const despertar = () => {
      if (!raf) raf = requestAnimationFrame(paso);
    };

    const mover = (e: PointerEvent) => {
      const caja = el.getBoundingClientRect();
      ola = -1;
      foco = (e.clientX - caja.left) / caja.width;
      despertar();
    };
    const salir = () => {
      foco = null;
      despertar();
    };

    // Al llegar abajo pasa una vez sola, para que se sepa que se mueve.
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || foco !== null) return;
        ola = 0;
        despertar();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    el.addEventListener("pointermove", mover, { passive: true });
    el.addEventListener("pointerleave", salir);
    el.addEventListener("pointercancel", salir);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", mover);
      el.removeEventListener("pointerleave", salir);
      el.removeEventListener("pointercancel", salir);
    };
  }, []);

  return (
    <p ref={root} className="pie-nombre">
      <span className="sr-only">Pablo Redondo</span>
      {PALABRAS.map((p) => (
        <span key={p} data-palabra aria-hidden>
          {[...p].map((l, i) => (
            <i key={i}>{l}</i>
          ))}
        </span>
      ))}
    </p>
  );
}
