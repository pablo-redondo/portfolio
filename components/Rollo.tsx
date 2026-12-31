"use client";

import { useRef, useState } from "react";
import { Flecha } from "@/components/Flecha";

/**
 * Tira que se desliza de lado, con lo de detrás asomando. El desplazamiento es el del navegador:
 * dedo, trackpad y flechas del teclado. Los botones son para quien va con ratón, que en un Mac ni
 * siquiera ve la barra.
 */
export function Rollo({
  etiqueta,
  className = "",
  children,
}: {
  etiqueta: string;
  className?: string;
  children: React.ReactNode;
}) {
  const tira = useRef<HTMLDivElement>(null);
  const [tope, setTope] = useState<"ini" | "fin" | "">("ini");

  const mirar = () => {
    const e = tira.current!;
    const fin = e.scrollWidth - e.clientWidth;
    setTope(e.scrollLeft < 8 ? "ini" : e.scrollLeft > fin - 8 ? "fin" : "");
  };

  const pasar = (hacia: 1 | -1) => {
    const e = tira.current!;
    const pieza = e.querySelector("li")!;
    e.scrollBy({
      left: hacia * (pieza.offsetWidth + parseFloat(getComputedStyle(pieza.parentElement!).columnGap)),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  return (
    <div className={`rollo ${className}`}>
      <div
        ref={tira}
        className="rollo-tira"
        role="region"
        aria-label={etiqueta}
        tabIndex={0}
        onScroll={mirar}
      >
        {children}
      </div>
      <div className="wrap rollo-mandos">
        <button type="button" aria-label="Anterior" aria-disabled={tope === "ini"} onClick={() => pasar(-1)}>
          <Flecha />
        </button>
        <button type="button" aria-label="Siguiente" aria-disabled={tope === "fin"} onClick={() => pasar(1)}>
          <Flecha />
        </button>
      </div>
    </div>
  );
}
