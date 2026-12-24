"use client";

import { useEffect } from "react";

/**
 * El guion de cómo entra cada sección: qué gesto hace cada cosa y cuánto deja
 * pasar antes de la siguiente, en milisegundos. Los gestos están en «La web se
 * monta sola», en globals.css.
 */
const GUION = [
  ["titular", 170, ".titular"],
  [
    "texto",
    110,
    ".titular:not(h1) ~ .lead, .sigue, .case-section > .prose, .decision > :is(h3, .prose), .phases > li, .gate-from, .gate li, .gate-to, .flow li",
  ],
  ["fila", 60, ".live-row, .rows-soft > li, .taps > div, .privacidad > div, .faltas li"],
  ["muro", 260, ".muro"],
  ["unidad", 110, ".unit, .final-toma"],
  ["barras", 160, ".bars"],
  ["asoma", 110, ".next-art"],
  ["pieza", 110, ".monta, .case-section > .live, .flow, .swap, .code, .shots .shot"],
] as const;

const TODO = GUION.map(([, , selector]) => selector).join(", ");

/** Nadie espera más que esto, por mucho que entre de golpe. */
const TOPE = 700;

/**
 * El regidor. Da la salida a cada cosa cuando asoma, y si entran varias a la vez
 * las pone en fila en el orden de la página: el titular, su texto y sus piezas.
 * Con animaciones atadas al scroll no se podía: la letra iba por reloj y las
 * piezas con el dedo, y nunca coincidían.
 *
 * Solo esconde lo que aún está por debajo de la pantalla, así que nada parpadea
 * al cargar, y sin JavaScript se ve todo.
 */
export function useMontaje(pathname: string) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const relojes = new Set<ReturnType<typeof setTimeout>>();
    let libre = 0;

    const entra = (el: HTMLElement) => {
      const [gesto, paso] = GUION.find(([, , selector]) => el.matches(selector))!;
      const ahora = performance.now();
      const sale = Math.min(Math.max(ahora, libre), ahora + TOPE);
      libre = sale + paso;

      el.style.setProperty("--espera", `${Math.round(sale - ahora)}ms`);
      el.dataset.entra = gesto;
      delete el.dataset.espera;

      // Fuera al acabar: un `clip-path` o un `transform` puestos recortan el foco y las sombras.
      const reloj = setTimeout(() => {
        relojes.delete(reloj);
        delete el.dataset.entra;
        el.style.removeProperty("--espera");
      }, sale - ahora + 2000);
      relojes.add(reloj);
    };

    const vigia = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting, boundingClientRect } of entradas) {
          const el = target as HTMLElement;
          if (el.dataset.espera === undefined) {
            // Primer aviso, el de observar: lo que ya está a la vista se queda como está.
            if (boundingClientRect.top >= innerHeight) el.dataset.espera = "";
            else vigia.unobserve(el);
          } else if (isIntersecting) {
            vigia.unobserve(el);
            entra(el);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );

    for (const el of document.querySelectorAll(`#contenido :is(${TODO})`)) vigia.observe(el);

    return () => {
      vigia.disconnect();
      relojes.forEach(clearTimeout);
    };
  }, [pathname]);
}
