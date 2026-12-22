import Link from "next/link";
import type { Project } from "@/content/types";
import { MetricBars } from "@/components/MetricBars";
import { Shot, esMovil } from "@/components/Shot";

/** Ficha grande de la portada: el color del cable y sus capturas, en montón. */
export function ProjectTile({
  project,
  size,
}: {
  project: Project;
  size: "full" | "wide" | "normal";
}) {
  const moviles = project.images.filter(esMovil);
  const sizes =
    size === "full"
      ? "(min-width: 900px) 58vw, 100vw"
      : size === "wide"
        ? "(min-width: 900px) 55vw, 100vw"
        : "(min-width: 900px) 40vw, 100vw";

  return (
    <Link
      href={`/proyectos/${project.slug}`}
      className="tile"
      data-size={size}
      style={{ "--c": project.cable.color, "--k": project.cable.ink } as React.CSSProperties}
    >
      <div className="tile-text">
        <h3 className="d2">{project.title}</h3>
        <p className="lead">{project.tagline}</p>
        {size === "full" && project.metric && (
          <div className="mt-4 max-w-md">
            <MetricBars metric={project.metric} />
          </div>
        )}
        <span className="tile-go">Ver el caso</span>
      </div>
      <div className="tile-art">
        {moviles.length > 0 ? (
          <div className="phones">
            {moviles.map((img) => (
              <Shot key={img.base} image={img} sizes="(min-width: 900px) 13vw, 30vw" decorative />
            ))}
          </div>
        ) : (
          <div className="pile">
            {project.images[1] && <Shot image={project.images[1]} sizes={sizes} decorative />}
            <Shot image={project.images[0]} sizes={sizes} decorative />
          </div>
        )}
      </div>
    </Link>
  );
}
