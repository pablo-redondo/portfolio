import type { Metadata } from "next";
import { ProjectTile } from "@/components/ProjectTile";
import { Titular } from "@/components/Titular";
import { projects } from "@/content/projects";

const TITLE = "Proyectos";
const DESCRIPTION = "Proyectos full-stack, herramientas y experimentos de Pablo Redondo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} · Pablo Redondo`, description: DESCRIPTION },
};

export default function ProyectosPage() {
  return (
    <div className="wrap" data-de-un-vistazo>
      <div className="cabeza cabeza-proyectos">
        <Titular as="h1" className="d1">Ocho proyectos, todos en marcha</Titular>
        <p className="lead soft">
          Cada uno cuenta qué decidí, qué se me complicó y cómo quedó. El código lo escribo
          dirigiendo a una IA (Claude); la arquitectura y las decisiones son mías.
        </p>
      </div>
      <div className="tiles">
        {projects.map((p, i) => (
          <ProjectTile key={p.slug} project={p} aLaVista={i < 4} />
        ))}
      </div>
    </div>
  );
}
