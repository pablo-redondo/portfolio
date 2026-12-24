"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copia un dato de contacto al portapapeles.
 *
 * Se pinta siempre, igual en servidor que en navegador: comprobar
 * `navigator.clipboard` antes obligaría a decidirlo tras montar. Si la API
 * no está, el fallo se ve al pulsar, que es cuando importa.
 */
export function Copiar({ value, que }: { value: string; que: string }) {
  const [estado, setEstado] = useState<"listo" | "copiado" | "error">("listo");
  const temporizador = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setEstado("copiado");
    } catch {
      setEstado("error");
    }
    clearTimeout(temporizador.current);
    temporizador.current = setTimeout(() => setEstado("listo"), 2000);
  };

  return (
    <button type="button" onClick={copiar} className="btn copiar" aria-live="polite">
      {estado === "copiado" ? (
        "Copiado"
      ) : estado === "error" ? (
        "No se pudo"
      ) : (
        <>
          Copiar<span className="sr-only"> {que}</span>
        </>
      )}
    </button>
  );
}
