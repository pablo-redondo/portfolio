"use client";

import { useEffect } from "react";

/**
 * Qué gesto hace cada cosa al entrar. Los gestos están en «La web se monta
 * sola», en globals.css.
 */
const GUION = [
  ["titular", ".titular"],
  [
    "texto",
    ".titular:not(h1) ~ .lead, .sigue, .case-section .prose, .cambio, .gate-from, .gate li, .gate-to, .flow li, .faltas > li",
  ],
  ["fila", ".live-row, .auditoria li, .historial li, .privacidad > div"],
  ["aun", ".aun"],
  ["acreditaciones", ".acreditaciones"],
  ["teclas", ".teclas"],
  ["unidad", ".final-toma"],
  ["capas", ".capas fieldset"],
  ["pieza", ".monta, .flow, .case-section .wrap > .code"],
  ["pie", ".pie"],
] as const;

const TODO = GUION.map(([, selector]) => selector).join(", ");

/** Los `@keyframes` que lleva el scroll. Lo demás que se mueva dentro va a su aire. */
const GESTOS = new Set([
  "letra-abre",
  "letra-sube",
  "texto-sale",
  "fila-tiende",
  "fila-corre",
  "monta",
  "unidad-entra",
  "cifra-cuenta",
  "cubo-cae",
  "acredita-cae",
  "tecla-cae",
  "capa-encaja",
  "escudo-sella",
  "tapa-recoge",
  "pie-sube",
  "aun-aprieta",
  "aun-cabe",
]);

/** Se monta entero en lo que tarda en subir del borde de abajo a esta altura de la pantalla. */
const MONTADA = 0.5;
/** Cuánto va por detrás lo de la derecha, en pantallas: así una fila entra pieza a pieza. */
const FILA = 0.12;
/** Sin moverse este rato, el scroll se da por parado. */
const PARADO_MS = 160;

type Pieza = {
  el: HTMLElement;
  gesto: string;
  arriba: number;
  abajo: number;
  /** Scroll en el que empieza a montarse y en el que ya está. */
  ini: number;
  fin: number;
  /** Se ve sin haber bajado nada: no se esconde nunca. */
  fija: boolean;
  /** De 0, recogida, a 1, montada. */
  p: number;
  anims: Animation[] | null;
  dura: number;
};

/**
 * La moviola. Cada cosa se monta según sube por la pantalla y, al volver, hace
 * lo mismo al revés. El gesto sigue siendo una animación de CSS; aquí solo se
 * le mueve el tiempo.
 *
 * No va clavada al dedo, que dejaba frases a medio salir: al parar, lo que
 * estuviera a medias termina. Y bajando nada retrocede, ni subiendo avanza.
 *
 * Sin JavaScript, o si se pide menos movimiento, se ve todo puesto.
 */
export function useMontaje(pathname: string) {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const piezas: Pieza[] = [];
    let alto = 0;
    let y = 0;
    let bajando = true;
    let movido = 0;
    let antes = 0;
    let cuadro = 0;
    let nace = 0;

    const medir = () => {
      // No `innerHeight`: en el móvil cambia al esconderse la barra del navegador.
      alto = document.documentElement.clientHeight;
      const ancho = document.documentElement.clientWidth;
      const tope = document.documentElement.scrollHeight - alto;
      for (const pieza of piezas) {
        // Con `offsetTop`, que no cuenta el `transform` que lleve puesto a medio montar.
        let arriba = 0;
        let izquierda = 0;
        for (let e: HTMLElement | null = pieza.el; e; e = e.offsetParent as HTMLElement | null) {
          arriba += e.offsetTop;
          izquierda += e.offsetLeft;
        }
        const retraso = Math.max(0, izquierda / ancho) * FILA * alto;
        pieza.arriba = arriba;
        pieza.abajo = arriba + pieza.el.offsetHeight;
        pieza.fija = arriba < alto;
        // Lo del final de la página no llega tan arriba: acaba donde acaba el scroll.
        pieza.fin = Math.min(arriba - alto * MONTADA + retraso, tope - 8);
        pieza.ini = Math.min(arriba - alto + retraso, pieza.fin - alto * 0.15);
      }
    };

    const poner = (pieza: Pieza) => {
      const { el, p, gesto } = pieza;
      if (p > 0 && p < 1) {
        if (!el.dataset.entra) el.dataset.entra = gesto;
      } else if (el.dataset.entra) {
        // Montada se queda limpia: un `clip-path` o un `transform` puestos recortan el foco.
        delete el.dataset.entra;
        pieza.anims = null;
      }
      if (p === 0) el.dataset.espera = "";
      else delete el.dataset.espera;
    };

    /** Sin animar: lo que está a la vista, puesto, y lo de más abajo, recogido. */
    const colocar = () => {
      for (const pieza of piezas) {
        pieza.p = pieza.arriba >= y + alto ? 0 : 1;
        poner(pieza);
      }
    };

    const enfocada = (el: HTMLElement) =>
      el.matches(":focus-visible") || el.querySelector(":focus-visible") !== null;

    const mover = (ahora: number) => {
      // El primer fotograma trae la hora de antes de pedirlo: sin el cero, retrocedía.
      const dt = Math.min(Math.max(ahora - antes, 0), 50);
      antes = ahora;
      if (scrollY !== y) {
        // Un salto nada más llegar es el navegador, que vuelve adonde estabas: eso ya lo habías visto.
        const vuelta = ahora - nace < 600 && Math.abs(scrollY - y) > alto / 2;
        bajando = scrollY > y;
        y = scrollY;
        movido = ahora;
        if (vuelta) colocar();
      }
      const parado = ahora - movido > PARADO_MS;
      let queda = !parado;
      const vivas: Pieza[] = [];

      for (const pieza of piezas) {
        const { p, fija, arriba, abajo, ini, fin } = pieza;
        let q: number;
        if (fija || abajo <= y) q = 1;
        else if (arriba >= y + alto) q = 0;
        else {
          const sitio = Math.min(Math.max((y - ini) / (fin - ini), 0), 1);
          let meta: number;
          // Al pararse subiendo solo se va lo que está pegado al borde: más, y quedaba un vacío.
          if (parado) meta = (bajando ? Math.max(p, sitio) > 0 : sitio > 0.3) ? 1 : 0;
          else meta = bajando ? Math.max(p, sitio) : Math.min(p, sitio);
          // Con el teclado se llega antes que con el scroll.
          if (meta < 1 && enfocada(pieza.el)) meta = 1;

          const paso = (meta - p) * (1 - Math.exp(-dt / 70));
          // Ni en un salto de media página se come el gesto.
          const max = (dt * 1.9) / pieza.dura;
          q = p + Math.min(Math.max(paso, -max), max);
          if (Math.abs(meta - q) < 0.004) q = meta;
          else queda = true;
        }
        if (q !== p) {
          pieza.p = q;
          poner(pieza);
          if (q > 0 && q < 1) vivas.push(pieza);
        }
      }

      // En otra vuelta: `getAnimations` recalcula los estilos, y así lo hace una sola vez.
      for (const pieza of vivas) {
        if (!pieza.anims) {
          pieza.anims = pieza.el
            .getAnimations({ subtree: true })
            .filter(
              (a) =>
                GESTOS.has((a as CSSAnimation).animationName) &&
                (a.effect as KeyframeEffect).target?.closest("[data-entra]") === pieza.el,
            );
          pieza.anims.forEach((a) => a.pause());
          pieza.dura = Math.max(
            400,
            ...pieza.anims.map((a) => Number(a.effect!.getComputedTiming().endTime)),
          );
        }
        for (const a of pieza.anims) a.currentTime = pieza.p * pieza.dura;
      }

      cuadro = queda ? requestAnimationFrame(mover) : 0;
    };

    const arrancar = () => {
      if (cuadro) return;
      antes = performance.now();
      movido = antes;
      cuadro = requestAnimationFrame(mover);
    };

    const tamano = new ResizeObserver(() => {
      medir();
      arrancar();
    });

    // Un fotograma después: al volver atrás, el navegador aún no ha puesto el scroll en su sitio.
    cuadro = requestAnimationFrame(() => {
      cuadro = 0;
      for (const el of document.querySelectorAll<HTMLElement>(
        `:is(#contenido, footer) :is(${TODO})`,
      )) {
        const [gesto] = GUION.find(([, selector]) => el.matches(selector))!;
        piezas.push({
          el, gesto, arriba: 0, abajo: 0, ini: 0, fin: 0, fija: false, p: 1, anims: null, dura: 1000,
        });
      }
      medir();
      y = scrollY;
      nace = performance.now();
      colocar();
      addEventListener("scroll", arrancar, { passive: true });
      addEventListener("focusin", arrancar);
      tamano.observe(document.body);
    });

    return () => {
      cancelAnimationFrame(cuadro);
      removeEventListener("scroll", arrancar);
      removeEventListener("focusin", arrancar);
      tamano.disconnect();
      // El pie sigue ahí en la página siguiente.
      for (const { el } of piezas) {
        delete el.dataset.entra;
        delete el.dataset.espera;
      }
    };
  }, [pathname]);
}
