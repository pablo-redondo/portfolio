"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Toma } from "@/components/Toma";
import { useDeploymentStatus } from "@/hooks/useDeploymentStatus";
import type { ProjectImage } from "@/content/types";
import { CAMARA_LENTA } from "@/content/camara-lenta";

export type PatchPort = {
  slug: string;
  label: string;
  title: string;
  tagline: string;
  color: string;
  ink: string;
  images: ProjectImage[];
};

type Punto = { x: number; y: number };
type Cable = {
  /** Trazado en reposo, muestreado a distancias iguales. */
  base: Punto[];
  /** Desplazamiento y velocidad de cada punto: la vibración. */
  d: Punto[];
  v: Punto[];
  /** Extremo suelto: cuánto se ha apartado la clavija de su puerto. */
  fin: Punto;
  finV: Punto;
};

/** Lo que descansa la luz en su puerto entre una vuelta y la siguiente. */
const PAUSA_MS = 1400;

/** Puntos por cable. Suficientes para que la curva no se vea facetada. */
const N = 36;

/** Tramo horizontal, cuarto de círculo y caída vertical hasta el puerto. */
function trazar(x0: number, y0: number, px: number, py: number, radio: number): Punto[] {
  const r = Math.max(8, Math.min(radio, py - y0 - 16));
  const recto = Math.max(0, x0 - px - r);
  const arco = (Math.PI / 2) * r;
  const total = recto + arco + (py - y0 - r);
  return Array.from({ length: N }, (_, j) => {
    const s = (total * j) / (N - 1);
    if (s < recto) return { x: x0 - s, y: y0 };
    if (s < recto + arco) {
      const a = (s - recto) / r;
      return { x: px + r - Math.sin(a) * r, y: y0 + r - Math.cos(a) * r };
    }
    return { x: px, y: y0 + r + (s - recto - arco) };
  });
}

function aTrazo(p: Punto[]): string {
  let s = `M${p[0].x.toFixed(1)} ${p[0].y.toFixed(1)}`;
  for (let j = 1; j < p.length - 1; j++) {
    const mx = (p[j].x + p[j + 1].x) / 2;
    const my = (p[j].y + p[j + 1].y) / 2;
    s += `Q${p[j].x.toFixed(1)} ${p[j].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const f = p[p.length - 1];
  return `${s}L${f.x.toFixed(1)} ${f.y.toFixed(1)}`;
}

/**
 * El panel de parcheo de la portada: un cable por proyecto, enchufado a su
 * puerto. Los LEDs son el estado real de cada despliegue.
 *
 * Los puertos son enlaces normales y funcionan sin JavaScript; los cables
 * son un adorno encima (`pointer-events: none`) que se mide y se dibuja al
 * montar. La física escribe directamente en los atributos del SVG: pasar 7
 * trazados por React en cada fotograma sería tirar trabajo.
 */
export function PatchPanel({
  ports,
  onElegir,
  onPasar,
}: {
  ports: PatchPort[];
  onElegir?: (i: number, puerto: HTMLElement) => void;
  /** El ratón se ha ido del puerto, quizá sin llegar a pararse. */
  onPasar?: () => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const holes = useRef<(HTMLSpanElement | null)[]>([]);
  const groups = useRef<(SVGGElement | null)[]>([]);
  const pulsar = useRef<(i: number) => void>(() => {});
  /** Selección en el momento de tocar: el foco la cambia antes que el click. */
  const antesDelToque = useRef(0);
  const [sel, setSel] = useState(0);
  const [suelto, setSuelto] = useState<number | null>(null);
  const { state, services } = useDeploymentStatus();

  useEffect(() => {
    const el = root.current;
    const lienzo = svg.current;
    if (!el || !lienzo) return;

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cables: Cable[] = [];
    let escala = 1;
    let raf = 0;
    let arrastre: { i: number; x: number; y: number; movido: boolean } | null = null;
    let raton: Punto | null = null;

    const pintar = () => {
      cables.forEach((c, i) => {
        const g = groups.current[i];
        if (!g) return;
        const pts = c.base.map((b, j) => {
          // El extremo tira del resto con una cúbica: el cable cede cerca
          // de la clavija y apenas se entera en el borde de la pantalla.
          const w = (j / (N - 1)) ** 3;
          return { x: b.x + c.d[j].x + c.fin.x * w, y: b.y + c.d[j].y + c.fin.y * w };
        });
        const trazo = aTrazo(pts);
        g.querySelectorAll("path[data-c], path[data-luz]").forEach((p) => p.setAttribute("d", trazo));
        const f = pts[N - 1];
        const a = pts[N - 4];
        const giro = (Math.atan2(f.y - a.y, f.x - a.x) * 180) / Math.PI - 90;
        g.querySelector("[data-plug]")?.setAttribute(
          "transform",
          `translate(${f.x.toFixed(1)} ${f.y.toFixed(1)}) rotate(${giro.toFixed(1)}) scale(${escala})`,
        );
      });
    };

    const paso = () => {
      let energia = 0;
      cables.forEach((c, i) => {
        for (let k = 0; k < 2; k++) {
          for (let j = 1; j < N - 1; j++) {
            for (const e of ["x", "y"] as const) {
              const tension = c.d[j - 1][e] + c.d[j + 1][e] - 2 * c.d[j][e];
              c.v[j][e] = (c.v[j][e] + tension * 0.3 - c.d[j][e] * 0.012) * 0.965;
            }
          }
          for (let j = 1; j < N - 1; j++) {
            c.d[j].x += c.v[j].x;
            c.d[j].y += c.v[j].y;
            energia += Math.abs(c.v[j].x) + Math.abs(c.v[j].y);
          }
        }
        if (arrastre?.i !== i) {
          for (const e of ["x", "y"] as const) {
            c.finV[e] = (c.finV[e] - c.fin[e] * 0.16) * 0.74;
            c.fin[e] += c.finV[e];
            energia += Math.abs(c.finV[e]) + Math.abs(c.fin[e]);
          }
        }
      });
      pintar();
      // Sin nada moviéndose no hay bucle: en reposo no gasta nada.
      raf = energia > 0.4 || arrastre?.movido ? requestAnimationFrame(paso) : 0;
    };
    const despertar = () => {
      if (!raf && !quieto) raf = requestAnimationFrame(paso);
    };

    const medir = () => {
      // Al cambiar de página puede llegar una medida cuando el panel ya no está.
      if (!el.isConnected) return;
      const r = el.getBoundingClientRect();
      const ancho = document.documentElement.clientWidth;
      const grande = ancho >= 900;
      const n = ports.length;
      const hueco = grande ? 25 : 13;
      escala = grande ? 1.2 : 0.62;
      lienzo.style.setProperty("--g", grande ? "16px" : "8px");
      cables = ports.map((_, i) => {
        const h = holes.current[i]!.getBoundingClientRect();
        const px = h.left - r.left + h.width / 2;
        const py = h.top - r.top + h.height * 0.2;
        const cero = () => Array.from({ length: N }, () => ({ x: 0, y: 0 }));
        return {
          base: trazar(
            ancho - r.left + 30,
            (grande ? 16 : 10) + i * hueco,
            px,
            py,
            (grande ? 58 : 26) + (n - 1 - i) * (grande ? 9 : 5),
          ),
          d: cero(),
          v: cero(),
          fin: { x: 0, y: 0 },
          finV: { x: 0, y: 0 },
        };
      });
      cables.forEach((c, i) => {
        let largo = 0;
        for (let j = 1; j < N; j++) {
          largo += Math.hypot(c.base[j].x - c.base[j - 1].x, c.base[j].y - c.base[j - 1].y);
        }
        groups.current[i]?.style.setProperty("--largo", `${largo.toFixed(0)}px`);
      });
      pintar();
      lienzo.style.visibility = "visible";
    };

    // Pasar el ratón por encima los rasga como cuerdas.
    const mover = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const p = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (arrastre) {
        const dx = e.clientX - arrastre.x;
        const dy = e.clientY - arrastre.y;
        if (!arrastre.movido && Math.hypot(dx, dy) > 6) {
          arrastre.movido = true;
          setSuelto(arrastre.i);
        }
        if (arrastre.movido) {
          cables[arrastre.i].fin = { x: dx, y: dy };
          despertar();
        }
        return;
      }
      if (raton && !quieto) {
        const dx = Math.max(-26, Math.min(26, p.x - raton.x));
        const dy = Math.max(-26, Math.min(26, p.y - raton.y));
        let toca = false;
        cables.forEach((c) => {
          c.base.forEach((b, j) => {
            if (j < 1 || j > N - 3) return;
            const dist = Math.hypot(b.x + c.d[j].x - p.x, b.y + c.d[j].y - p.y);
            if (dist > 34) return;
            const f = (1 - dist / 34) * 0.22;
            c.v[j].x += dx * f;
            c.v[j].y += dy * f;
            toca = true;
          });
        });
        if (toca) despertar();
      }
      raton = p;
    };

    const bajar = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      const i = holes.current.findIndex((h) =>
        h?.closest("a")?.contains(e.target as Node),
      );
      if (i >= 0) arrastre = { i, x: e.clientX, y: e.clientY, movido: false };
    };

    const soltar = () => {
      if (!arrastre) return;
      if (arrastre.movido) {
        // El click llega justo después de soltar: si se estaba tirando del
        // cable, no debe abrir el proyecto.
        const parar = (ev: MouseEvent) => {
          ev.preventDefault();
          ev.stopPropagation();
        };
        window.addEventListener("click", parar, { capture: true, once: true });
        window.setTimeout(() => window.removeEventListener("click", parar, true), 60);
        if (quieto) {
          cables[arrastre.i].fin = { x: 0, y: 0 };
          pintar();
        }
      }
      arrastre = null;
      setSuelto(null);
      despertar();
    };

    pulsar.current = (i) => {
      const c = cables[i];
      if (!c || quieto) return;
      for (let j = 6; j < N - 4; j++) c.v[j].y -= 2.2 * Math.sin((j / N) * Math.PI);
      despertar();
    };

    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    // La anchura de las etiquetas cambia cuando llega la fuente.
    document.fonts?.ready.then(medir);
    window.addEventListener("pointermove", mover, { passive: true });
    window.addEventListener("pointerup", soltar);
    window.addEventListener("pointercancel", soltar);
    el.addEventListener("pointerdown", bajar);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointercancel", soltar);
      el.removeEventListener("pointerdown", bajar);
    };
  }, [ports]);

  // La luz de cada cable: sale del puerto, llega al borde y vuelve en lo que
  // tardó de verdad la última respuesta. Si el proyecto no contesta, no vuelve.
  // Con la API de animaciones y no con CSS: el viaje dura distinto en cada
  // cable y la pausa no, y eso en un `@keyframes` no se puede escribir.
  useEffect(() => {
    const el = root.current;
    if (!el || state !== "ready") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const enPuerto = "calc(var(--luz) - var(--largo))";
    const vivas = ports.flatMap((p, i) => {
      const s = services.find((x) => x.slug === p.slug);
      if (!s || s.state === "unknown") return [];
      const cae = s.state === "down" || s.latencyMs === null;
      const viaje = (cae ? 150 : s.latencyMs!) * CAMARA_LENTA;
      const total = viaje + PAUSA_MS;
      const llega = viaje / total;
      // El retraso escalona las salidas y deja que antes entren los cables.
      const reloj = { duration: total, iterations: Infinity, delay: 1300 + i * 170 };

      const luces = [...(groups.current[i]?.querySelectorAll("path[data-luz]") ?? [])].map((luz) =>
        luz.animate(
          cae
            ? [
                { strokeDashoffset: enPuerto, opacity: 1 },
                { strokeDashoffset: "calc(var(--largo) * -0.5)", opacity: 1, offset: llega / 2 },
                { strokeDashoffset: "calc(var(--largo) * -0.5)", opacity: 0, offset: llega },
                { strokeDashoffset: "calc(var(--largo) * -0.5)", opacity: 0 },
              ]
            : [
                { strokeDashoffset: enPuerto, opacity: 1 },
                { strokeDashoffset: "0px", opacity: 1, offset: llega / 2 },
                { strokeDashoffset: enPuerto, opacity: 1, offset: llega },
                { strokeDashoffset: enPuerto, opacity: 1 },
              ],
          reloj,
        ),
      );
      const bombilla = holes.current[i]?.parentElement?.querySelector(".port-led");
      if (cae || !bombilla) return luces;
      const golpe = Math.min(0.98, llega + 260 / total);
      return [
        ...luces,
        bombilla.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(1)", offset: llega },
            { transform: "scale(1.7)", offset: (llega + golpe) / 2 },
            { transform: "scale(1)", offset: golpe },
            { transform: "scale(1)" },
          ],
          reloj,
        ),
      ];
    });

    // Fuera de la pantalla no hay nadie mirando: se paran.
    const io = new IntersectionObserver(([e]) =>
      vivas.forEach((a) => (e.isIntersecting ? a.play() : a.pause())),
    );
    io.observe(el);
    return () => {
      io.disconnect();
      vivas.forEach((a) => a.cancel());
    };
  }, [ports, services, state]);

  const led = (slug: string, i: number) => {
    if (suelto === i) return "off";
    if (state !== "ready") return state === "loading" ? "loading" : "off";
    return services.find((s) => s.slug === slug)?.state ?? "off";
  };

  const elegir = (i: number) => {
    const puerto = holes.current[i];
    if (puerto) onElegir?.(i, puerto);
    if (i === sel) return;
    setSel(i);
    pulsar.current(i);
  };

  const actual = ports[sel];
  const servicio = services.find((s) => s.slug === actual.slug);
  const estado =
    suelto === sel
      ? "Desenchufado. Suéltalo y vuelve solo."
      : state === "loading"
        ? "Comprobando si responde…"
        : servicio?.state === "up"
          ? `En línea, ${servicio.latencyMs} ms`
          : servicio?.state === "down"
            ? "Ahora mismo no responde"
            : "Sin datos de estado";

  return (
    <div ref={root} className="patch">
      <svg
        ref={svg}
        aria-hidden
        className="patch-svg cable-draw"
        width="100%"
        height="1"
        style={{ visibility: "hidden" }}
      >
        {ports.map((p, i) => (
          <g
            key={p.slug}
            ref={(g) => {
              groups.current[i] = g;
            }}
            data-suelto={suelto === i || undefined}
            style={{ "--i": i } as React.CSSProperties}
            fill="none"
            strokeLinecap="round"
          >
            <path
              data-c
              pathLength={1}
              stroke="rgb(20 22 23 / 0.16)"
              style={{ strokeWidth: "var(--g)", transform: "translate(5px, 9px)" }}
            />
            <path
              data-c
              pathLength={1}
              stroke={`color-mix(in oklab, ${p.color}, black 26%)`}
              style={{ strokeWidth: "var(--g)" }}
            />
            <path
              data-c
              pathLength={1}
              stroke={p.color}
              style={{ strokeWidth: "calc(var(--g) - 3px)" }}
            />
            <path
              data-c
              pathLength={1}
              stroke="rgb(255 255 255 / 0.45)"
              style={{ strokeWidth: 2, transform: "translate(-2px, -2px)" }}
            />
            {/* Escondida hasta que se sabe cuánto tarda. */}
            <path data-luz="borde" stroke="var(--chassis)" />
            <path data-luz="" stroke="var(--paper)" />
            <g data-plug>
              <g className="plug">
                <rect x="-13" y="-4" width="26" height="30" rx="2" fill="#e9ece8" />
                <path
                  d="M-9 14V25M-5.4 14V25M-1.8 14V25M1.8 14V25M5.4 14V25M9 14V25"
                  stroke="#c79a2a"
                  strokeWidth="1.7"
                  strokeLinecap="butt"
                />
                <path
                  d="M-8 -30h16l6 28v5h-28v-5z"
                  fill={p.color}
                  stroke={`color-mix(in oklab, ${p.color}, black 26%)`}
                  strokeWidth="1.5"
                />
              </g>
            </g>
          </g>
        ))}
      </svg>

      <div className="chassis">
        <div className="panel-side">
        <ul className="ports" aria-label="Proyectos">
          {ports.map((p, i) => (
            <li key={p.slug}>
              <Link
                href={`/proyectos/${p.slug}`}
                className="port"
                draggable={false}
                data-on={sel === i}
                style={{ "--c": p.color, "--k": p.ink } as React.CSSProperties}
                onPointerDown={() => {
                  antesDelToque.current = sel;
                }}
                onPointerEnter={(e) => e.pointerType !== "touch" && elegir(i)}
                onPointerLeave={(e) => e.pointerType !== "touch" && onPasar?.()}
                onFocus={() => elegir(i)}
                onClick={(e) => {
                  // Sin ratón no hay hover: el primer toque enseña el
                  // proyecto en la pantalla y el segundo lo abre.
                  if (window.matchMedia("(hover: none)").matches && antesDelToque.current !== i) {
                    e.preventDefault();
                    elegir(i);
                  }
                }}
              >
                <span
                  className="port-hole"
                  ref={(h) => {
                    holes.current[i] = h;
                  }}
                />
                <span className="port-led" data-led={led(p.slug, i)} aria-hidden />
                <span className="tape">{p.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="hint">Cada luz tarda lo que tarda ese proyecto en contestar, veinte veces más lento. Tira de un cable.</p>
        </div>

        <div className="readout">
          <p className="readout-name">{actual.title}</p>
          <p className="mt-2 text-[0.975rem] leading-snug text-[var(--on-chassis-2)]">
            {actual.tagline}
          </p>
        </div>

        <div className="tira">
          <Toma
            href={`/proyectos/${actual.slug}`}
            color={actual.color}
            led={led(actual.slug, sel)}
            detalle={estado}
          >
            Ver {actual.label === "Esta web" ? "esta web" : actual.label}
          </Toma>
          <Toma href="/proyectos" mazo={ports.map((p) => p.color)}>
            Ver los siete proyectos
          </Toma>
        </div>
      </div>
    </div>
  );
}
