import type { Metadata } from "next";
import Link from "next/link";
import { Shot } from "@/components/Shot";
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
    <div className="wrap pt-32 pb-28 md:pt-44 md:pb-40">
      <h1 className="d1 mb-12 md:mb-16">Proyectos</h1>
      <div className="border-b-2 border-[var(--ink)]">
        {projects.map((p) => (
          <Link
            key={p.slug}
            href={`/proyectos/${p.slug}`}
            className="index-row"
            style={{ "--c": p.cable.color, "--k": p.cable.ink } as React.CSSProperties}
          >
            <h2 className="d2">{p.title}</h2>
            <div>
              <p className="soft">{p.tagline}</p>
              <p className="index-tags">{p.tags.join(", ")}</p>
            </div>
            <span className="index-thumb">
              <Shot image={p.images[0]} sizes="13rem" decorative />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
