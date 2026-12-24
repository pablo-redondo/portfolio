import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/types";
import { Flecha } from "@/components/Flecha";
import { Shot } from "@/components/Shot";

/**
 * Ficha de /proyectos: una imagen, el nombre y una línea. El color del proyecto
 * va solo en la flecha. Con un párrafo, un botón que repetía el nombre y una
 * banda entera de color, siete seguidas saturaban la página.
 */
export function ProjectTile({
  project,
  destacada = false,
}: {
  project: Project;
  /** La primera: a lo ancho, y asoma al abrir la página. */
  destacada?: boolean;
}) {
  return (
    // El mismo nombre que la portada de su página: al abrirla, la ficha se convierte en ella.
    <ViewTransition name={`campo-${project.slug}`} share="campo" default="none">
      <Link
        href={`/proyectos/${project.slug}`}
        className="tile monta"
        transitionTypes={["proyecto"]}
        data-destacada={destacada || undefined}
        style={{ "--c": project.cable.color, "--k": project.cable.ink } as React.CSSProperties}
      >
        <div className="tile-art">
          <Shot
            image={project.ficha}
            sizes={destacada ? "(min-width: 900px) 55vw, 100vw" : "(min-width: 760px) 45vw, 100vw"}
            priority={destacada}
            decorative
          />
        </div>
        <div className="tile-text">
          <h2 className="d2">{project.title}</h2>
          <p className="tile-frase">{project.frase}</p>
        </div>
        <span className="tile-ir">
          <Flecha />
        </span>
      </Link>
    </ViewTransition>
  );
}
