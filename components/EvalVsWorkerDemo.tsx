"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Simulación, y lo dice: un `while (true)` de verdad en el hilo principal
 * congelaría esta misma página. Los dos lados son temporizadores inertes
 * que enseñan la diferencia, uno se queda colgado y el otro se corta.
 */
export function EvalVsWorkerDemo() {
  const [estado, setEstado] = useState<"idle" | "corriendo" | "terminado">("idle");
  const temporizador = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(temporizador.current), []);

  const ejecutar = () => {
    clearTimeout(temporizador.current);
    setEstado("corriendo");
    temporizador.current = setTimeout(() => setEstado("terminado"), 1600);
  };

  const lados = [
    {
      title: "eval() en el hilo principal",
      body: "El bucle comparte hilo con la página. Nadie puede pararlo.",
      led: { idle: "off", corriendo: "loading", terminado: "down" }[estado],
      texto: {
        idle: "En espera",
        corriendo: "Hilo bloqueado…",
        terminado: "Sigue bloqueado",
      }[estado],
    },
    {
      title: "Worker aparte y terminate()",
      body: "El bucle corre en otro hilo. El principal lleva el reloj y lo corta.",
      led: { idle: "off", corriendo: "loading", terminado: "up" }[estado],
      texto: {
        idle: "En espera",
        corriendo: "Ejecutando, con el reloj en marcha…",
        terminado: "Cortado a los 1,6 s",
      }[estado],
    },
  ];

  return (
    <div className="live mb-6 rounded-lg p-6 md:p-8">
      <div className="grid gap-8 sm:grid-cols-2">
        {lados.map((l) => (
          <div key={l.title}>
            <h3 className="d3">{l.title}</h3>
            <p className="mt-2 text-[var(--on-chassis-2)]">{l.body}</p>
            <p className="mt-4 flex items-center gap-3 font-semibold" aria-live="polite">
              <span className="port-led" data-led={l.led} aria-hidden />
              {l.texto}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={ejecutar} className="btn !border-[var(--paper)] !bg-[var(--paper)] !text-[var(--ink)]">
          {estado === "idle" ? "Lanzar un while (true)" : "Lanzarlo otra vez"}
        </button>
        <p className="text-[0.9375rem] text-[var(--on-chassis-2)]">
          Es una simulación: uno de verdad colgaría esta página.
        </p>
      </div>
    </div>
  );
}
