"use client";

import { useDeploymentStatus } from "@/hooks/useDeploymentStatus";
import type { ServiceStatus } from "@/app/api/status/route";

const TEXTO = { up: "En línea", down: "No responde", unknown: "Sin datos" } as const;

/** Latencia de las últimas comprobaciones. Con menos de dos no hay línea. */
function Traza({ history }: { history: ServiceStatus["history"] }) {
  const puntos = history.flatMap((h) => (h.latencyMs === null ? [] : [h.latencyMs])).slice(-40);
  if (puntos.length < 2) return null;
  const max = Math.max(...puntos);
  const d = puntos
    .map((v, i) => `${(i / (puntos.length - 1)) * 200},${27 - (v / max) * 24}`)
    .join(" ");
  return (
    <svg viewBox="0 0 200 28" preserveAspectRatio="none" className="h-7 w-full" aria-hidden>
      <polyline
        points={d}
        fill="none"
        stroke="color-mix(in oklab, var(--c), white 25%)"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** A tamaño real, 45 ms no se ven. El texto de la sección dice esta misma cifra. */
const CAMARA_LENTA = 20;

/** El paquete va y vuelve en lo que tardó la respuesta. Si no la hubo, no llega. */
function Cable({ estado, latencia }: { estado: string; latencia: number | null }) {
  const viaja = estado === "down" || latencia !== null;
  return (
    <span className="ping" data-estado={estado} aria-hidden>
      <span className="ping-via">
        {viaja && (
          <i style={{ animationDuration: `${(latencia ?? 150) * CAMARA_LENTA}ms` }} />
        )}
      </span>
      <span className="port-led" data-led={estado} />
    </span>
  );
}

export function LiveStatus({
  items,
}: {
  items: { slug: string; title: string; url: string; color: string }[];
}) {
  const { state, services } = useDeploymentStatus();

  return (
    <ul>
      {items.map((item) => {
        const s = services.find((x) => x.slug === item.slug);
        const led = state === "loading" ? "loading" : (s?.state ?? "off");
        return (
          <li key={item.slug} className="live-row" style={{ "--c": item.color } as React.CSSProperties}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate font-semibold hover:underline"
            >
              {item.title}
            </a>
            <Cable estado={led} latencia={s?.latencyMs ?? null} />
            <span className="live-spark">{s && <Traza history={s.history} />}</span>
            <span className="live-up text-[var(--on-chassis-2)] tabular-nums">
              {s && s.uptimePct !== null
                ? `${s.uptimePct.toLocaleString("es-ES", { maximumFractionDigits: 1 })} % en 30 días`
                : ""}
            </span>
            <span className="live-ms tabular-nums">
              {state === "loading"
                ? "Comprobando"
                : s?.state === "up"
                  ? `${s.latencyMs} ms`
                  : TEXTO[s?.state ?? "unknown"]}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
