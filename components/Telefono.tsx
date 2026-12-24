"use client";

import { useRef } from "react";
import { Copiar } from "@/components/Copiar";

const TECLAS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];
const LETRAS = ["", "ABC", "DEF", "GHI", "JKL", "MNO", "PQRS", "TUV", "WXYZ", "", "+", ""];

// Los dos tonos de cada tecla en un teléfono de verdad: uno por fila y otro por columna.
const FILAS = [697, 770, 852, 941];
const COLUMNAS = [1209, 1336, 1477];

/**
 * El móvil, en un teléfono que lo marca solo. Las luces son una animación de CSS
 * que se acaba: la página anterior tenía siete en bucle y se quedaba a 30 fps.
 * Las teclas suenan, pero no hacen falta para nada, así que se quedan fuera del
 * teclado y de los lectores de pantalla.
 */
export function Telefono({ numero, prefijo }: { numero: string; prefijo: string }) {
  const audio = useRef<AudioContext | null>(null);
  const cifras = numero.replace(/\s/g, "");

  const sonar = (i: number) => {
    // Se crea al pulsar: antes de un gesto el navegador lo deja mudo.
    const ctx = (audio.current ??= new AudioContext());
    void ctx.resume();
    const volumen = ctx.createGain();
    const t = ctx.currentTime;
    volumen.gain.setValueAtTime(0.06, t);
    volumen.gain.setValueAtTime(0.06, t + 0.14);
    volumen.gain.linearRampToValueAtTime(0, t + 0.18);
    volumen.connect(ctx.destination);
    for (const hz of [FILAS[Math.floor(i / 3)], COLUMNAS[i % 3]]) {
      const tono = ctx.createOscillator();
      tono.frequency.value = hz;
      tono.connect(volumen);
      tono.start(t);
      tono.stop(t + 0.2);
    }
  };

  // En qué puesto del número va cada cifra, saltando los espacios.
  const puestos = [...numero].map((_, i) => numero.slice(0, i).replace(/\s/g, "").length);

  return (
    <div className="aparato llega">
      <div className="fono-pantalla">
        <span>Mi móvil</span>
        <span className="sr-only">{numero}</span>
        <p aria-hidden>
          {[...numero].map((c, i) =>
            c === " " ? (
              " "
            ) : (
              <b key={i} style={{ "--n": puestos[i] } as React.CSSProperties}>
                {c}
              </b>
            ),
          )}
        </p>
      </div>
      <div className="fono-teclas" aria-hidden>
        {TECLAS.map((tecla, i) => (
          <button key={tecla} type="button" tabIndex={-1} onPointerDown={() => sonar(i)}>
            {[...cifras].map(
              (c, n) => c === tecla && <i key={n} style={{ "--n": n } as React.CSSProperties} />,
            )}
            <span>{tecla}</span>
            <small>{LETRAS[i]}</small>
          </button>
        ))}
      </div>
      <div className="aparato-pie">
        <a href={`tel:${prefijo}${cifras}`} className="btn">
          Llamar
        </a>
        <Copiar value={`${prefijo} ${numero}`} que="el número" />
      </div>
    </div>
  );
}
