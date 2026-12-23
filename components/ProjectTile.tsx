import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/types";
import { MetricBars } from "@/components/MetricBars";
import { Shot, esMovil } from "@/components/Shot";
import { Toma } from "@/components/Toma";

/** Las tres primeras tecnologías, sin lo que va entre paréntesis: en la tira no cabe. */
const principales = (project: Project) =>
  project.stack
    .flatMap((t) => t.name.replace(/ \(.*?\)/g, "").split(" + "))
    .slice(0, 3)
    .join(", ");

/** Ficha grande de /proyectos: el color del cable y sus capturas, en montón. */
export function ProjectTile({
  project,
  size,
  priority = false,
}: {
  project: Project;
  size: "full" | "wide" | "normal";
  /** La primera asoma al abrir la página: su captura no puede esperar. */
  priority?: boolean;
}) {
  const moviles = project.images.filter(esMovil);
  const sizes =
    size === "full"
      ? "(min-width: 900px) 58vw, 100vw"
      : size === "wide"
        ? "(min-width: 900px) 55vw, 100vw"
        : "(min-width: 900px) 40vw, 100vw";

  return (
    // El mismo nombre que la portada de su página: al abrirla, la ficha se convierte en ella.
    <ViewTransition name={`campo-${project.slug}`} share="campo" default="none">
      <Link
        href={`/proyectos/${project.slug}`}
        className="tile"
        data-size={size}
        style={{ "--c": project.cable.color, "--k": project.cable.ink } as React.CSSProperties}
      >
        <div className="tile-text">
          <h2 className="d2">{project.title}</h2>
          <p className="lead">{project.tagline}</p>
          {size === "full" && project.metric && (
            <div className="mt-4 max-w-md">
              <MetricBars metric={project.metric} />
            </div>
          )}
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
              <Shot image={project.images[0]} sizes={sizes} priority={priority} decorative />
            </div>
          )}
        </div>
        <Toma color={project.cable.color} detalle={principales(project)}>
          Ver el caso
        </Toma>
      </Link>
    </ViewTransition>
  );
}
