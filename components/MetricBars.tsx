import type { ProjectMetric } from "@/content/types";

/** Antes y después a escala: la barra corta es la noticia. */
export function MetricBars({ metric }: { metric: ProjectMetric }) {
  const antes = parseFloat(metric.before.value);
  const despues = parseFloat(metric.after.value);
  return (
    <div className="medida">
      <div className="bars">
        <p className="bar" data-old style={{ "--w": "100%" } as React.CSSProperties}>
          <i aria-hidden />
          <span>
            <span className="sr-only">Antes: </span>
            {metric.before.value}
          </span>
        </p>
        <p
          className="bar"
          style={{ "--w": `${Math.round((despues / antes) * 100)}%` } as React.CSSProperties}
        >
          <i aria-hidden />
          <span>
            <span className="sr-only">Después: </span>
            {metric.after.value}
          </span>
        </p>
      </div>
      <p className="sigue mt-4">{metric.note}</p>
    </div>
  );
}
