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
  aLaVista = false,
}: {
  project: Project;
  /** La primera: ocupa dos huecos de la rejilla. */
  destacada?: boolean;
  /** Asoma al abrir la página: su imagen no espera al scroll. */
  aLaVista?: boolean;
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
            // La imagen es apaisada y se recorta: pide el ancho entero, no el del hueco.
            sizes="(min-width: 1000px) 34rem, (min-width: 700px) 40vw, 11rem"
            priority={aLaVista}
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
