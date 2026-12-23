import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/types";
import { Flecha } from "@/components/Flecha";
import { MetricBars } from "@/components/MetricBars";
import { Shot, esMovil } from "@/components/Shot";

/**
 * Ficha de /proyectos. El fondo es el del panel de la portada y el color del
 * proyecto va solo en el botón: con la ficha entera de color y las capturas
 * trayendo los suyos, la página era un arcoíris.
 */
export function ProjectTile({
  project,
  destacada = false,
}: {
  project: Project;
  /** La primera: a lo ancho, con su cifra, y asoma al abrir la página. */
  destacada?: boolean;
}) {
  const moviles = project.images.filter(esMovil);

  return (
    // El mismo nombre que la portada de su página: al abrirla, la ficha se convierte en ella.
    <ViewTransition name={`campo-${project.slug}`} share="campo" default="none">
      <Link
        href={`/proyectos/${project.slug}`}
        className="tile"
        data-destacada={destacada || undefined}
        style={{ "--c": project.cable.color, "--k": project.cable.ink } as React.CSSProperties}
      >
        <div className="tile-art">
          {moviles.length > 0 ? (
            <div className="phones">
              {moviles.map((img) => (
                <Shot key={img.base} image={img} sizes="(min-width: 900px) 13vw, 28vw" decorative />
              ))}
            </div>
          ) : (
            <Shot
              image={project.ficha ?? project.images[0]}
              sizes={destacada ? "(min-width: 900px) 55vw, 100vw" : "(min-width: 900px) 45vw, 100vw"}
              priority={destacada}
              decorative
            />
          )}
        </div>
        <div className="tile-text">
          <h2 className="d2">{project.title}</h2>
          <p className="tile-frase">{project.frase ?? project.tagline}</p>
          {destacada && project.metric && (
            <div className="mt-6 max-w-md">
              <MetricBars metric={project.metric} />
            </div>
          )}
        </div>
        <span className="salto">
          Ver {project.label === "Esta web" ? "esta web" : project.label}
          <Flecha />
        </span>
      </Link>
    </ViewTransition>
  );
}
