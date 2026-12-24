"use client";

import { useEffect } from "react";

const ESPERAS_MS = [300, 1500, 4000];
const VACIA = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";

/**
 * Vuelve a pedir las imágenes que fallan. Con un antivirus o un proxy que abre
 * el tráfico, alguna petición se pierde antes de llegar al servidor, y el
 * navegador no lo intenta de nuevo hasta que recargas la página.
 *
 * Un solo escuchador para toda la web, y no un `onError` por captura: así
 * `Shot` sigue siendo un componente de servidor.
 */
export function ImageRetry() {
  useEffect(() => {
    const intentos = new WeakMap<HTMLImageElement, { de: string; n: number }>();
    const temporizadores = new Set<ReturnType<typeof setTimeout>>();

    function reintentar(img: HTMLImageElement) {
      const src = img.getAttribute("src") ?? "";
      if (!src.startsWith("/")) return;

      const de = src.replace(/[?&]r=\d+/, "");
      const previo = intentos.get(img);
      const n = previo?.de === de ? previo.n + 1 : 1;
      intentos.set(img, { de, n });

      if (n > ESPERAS_MS.length) {
        // Mejor el hueco del marco que el icono de imagen rota.
        img.removeAttribute("srcset");
        img.src = VACIA;
        return;
      }

      const t = setTimeout(() => {
        temporizadores.delete(t);
        // Si React ya le ha puesto otra imagen, esta ya no hace falta.
        if (!img.isConnected || img.getAttribute("src") !== src) return;
        // Dirección nueva en cada intento, para no recibir la misma copia mala.
        const nueva = (url: string) => `${url}${url.includes("?") ? "&" : "?"}r=${n}`;
        const srcset = img.getAttribute("srcset")?.replace(/[?&]r=\d+/g, "");
        if (srcset) img.srcset = srcset.replace(/(\S+)( \d+w)/g, (_, u, w) => nueva(u) + w);
        img.src = nueva(de);
      }, ESPERAS_MS[n - 1]);
      temporizadores.add(t);
    }

    // `error` no burbujea: hay que cazarlo en la fase de captura.
    const alFallar = (e: Event) => {
      if (e.target instanceof HTMLImageElement) reintentar(e.target);
    };
    document.addEventListener("error", alFallar, true);

    // Las que fallaron antes de que esto se montara.
    for (const img of document.images) {
      if (img.complete && img.naturalWidth === 0 && img.currentSrc) reintentar(img);
    }

    return () => {
      document.removeEventListener("error", alFallar, true);
      temporizadores.forEach(clearTimeout);
    };
  }, []);

  return null;
}
