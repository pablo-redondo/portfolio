import Link from "next/link";
import { Shot } from "@/components/Shot";
import { projects } from "@/content/projects";

/** Los siete en una línea cada uno, para la portada. En grande están en /proyectos. */
export function ProjectIndex() {
  return (
    <div className="border-b-2 border-[var(--ink)]">
      {projects.map((p) => (
        <Link
          key={p.slug}
          href={`/proyectos/${p.slug}`}
          className="index-row"
          style={{ "--c": p.cable.color, "--k": p.cable.ink } as React.CSSProperties}
        >
          <h3 className="d2">{p.title}</h3>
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
  );
}
