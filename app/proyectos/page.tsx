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
    <div className="wrap pt-32 pb-24 md:pt-44 md:pb-36">
      <Titular as="h1" className="d1">Siete proyectos, todos en marcha</Titular>
      <p className="lead soft mt-8 mb-12 max-w-2xl md:mb-16">
        Cada uno cuenta qué decidí, qué se me complicó y cómo quedó. El código lo escribo
        dirigiendo a una IA (Claude); la arquitectura y las decisiones son mías.
      </p>
      <div className="tiles">
        {projects.map((p, i) => (
          <ProjectTile key={p.slug} project={p} destacada={i === 0} />
        ))}
      </div>
    </div>
  );
}
