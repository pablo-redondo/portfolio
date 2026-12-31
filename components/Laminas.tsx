"use client";

import { useState } from "react";
import { Shot } from "@/components/Shot";
import type { ProjectImage } from "@/content/types";

/**
 * Las capturas de un proyecto, todas a la vista: una abierta y las demás en una rendija que se abre
 * al tocarla. Antes se deslizaban de lado, y lo que no se veía no lo miraba nadie.
 */
export function Laminas({ images }: { images: ProjectImage[] }) {
  const [abierta, setAbierta] = useState(0);

  return (
    <fieldset
      className="laminas monta"
      style={{ "--laminas": images.length } as React.CSSProperties}
    >
      <legend className="sr-only">Capturas: elige cuál abrir</legend>
      {images.map((img, i) => (
        <label key={img.base} className="lamina">
          <input
            type="radio"
            name="lamina"
            className="sr-only"
            checked={abierta === i}
            onChange={() => setAbierta(i)}
          />
          <Shot image={img} sizes="(min-width: 700px) 58rem, 92vw" />
          <i aria-hidden />
        </label>
      ))}
    </fieldset>
  );
}
