import type { Metadata } from "next";
import Link from "next/link";
import { Shot } from "@/components/Shot";
import { projects } from "@/content/projects";
import { PROJECT_TAGS } from "@/content/types";

const TITLE = "Proyectos";
const DESCRIPTION = "Proyectos full-stack, herramientas y experimentos de Pablo Redondo.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} · Pablo Redondo`, description: DESCRIPTION },
};

type Props = {
  searchParams: Promise<{ tag?: string }>;
};

export default async function ProyectosPage({ searchParams }: Props) {
  const { tag } = await searchParams;
  const activo = PROJECT_TAGS.find((t) => t === tag);
  const visibles = activo ? projects.filter((p) => p.tags.includes(activo)) : projects;

  return (
    <div className="wrap pt-32 pb-28 md:pt-44 md:pb-40">
      <h1 className="d1">Proyectos</h1>
      <nav aria-label="Filtrar por tipo" className="mt-10 mb-12 flex flex-wrap gap-2.5">
        <Link href="/proyectos" className="pill" data-active={!activo} aria-current={!activo ? "true" : undefined}>
          Todos
        </Link>
        {PROJECT_TAGS.map((t) => (
          <Link
            key={t}
            href={`/proyectos?tag=${encodeURIComponent(t)}`}
            className="pill"
            data-active={activo === t}
            aria-current={activo === t ? "true" : undefined}
          >
            {t}
          </Link>
        ))}
      </nav>
      <div className="border-b-2 border-[var(--ink)]">
        {visibles.map((p) => (
          <Link
            key={p.slug}
            href={`/proyectos/${p.slug}`}
            className="index-row"
            style={{ "--c": p.cable.color, "--k": p.cable.ink } as React.CSSProperties}
          >
            <h2 className="d2">{p.title}</h2>
            <p className="soft">{p.tagline}</p>
            <span className="index-thumb">
              <Shot image={p.images[0]} sizes="13rem" decorative />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
