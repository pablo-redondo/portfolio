"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { HeaderProject } from "@/components/Header";
import { useDeploymentStatus } from "@/hooks/useDeploymentStatus";

/** Los siete proyectos con su LED de verdad. Está en todas las páginas, así que
    no pregunta por el estado hasta que alguien baja hasta aquí. */
export function FooterStatus({ projects }: { projects: HeaderProject[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [cerca, setCerca] = useState(false);
  const { state, services } = useDeploymentStatus(cerca);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setCerca(true), {
      rootMargin: "200px",
    });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  const enLinea = services.filter((s) => s.state === "up").length;

  return (
    <div ref={root} className="pie-estado">
      <p>
        {state === "ready"
          ? `${enLinea} de ${services.length} proyectos en línea ahora mismo`
          : state === "loading"
            ? "Comprobando los proyectos"
            : "Los proyectos"}
      </p>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/proyectos/${p.slug}`}
              style={{ "--c": p.color, "--k": p.ink } as React.CSSProperties}
            >
              <span
                className="port-led"
                data-led={
                  state === "loading"
                    ? "loading"
                    : (services.find((s) => s.slug === p.slug)?.state ?? "off")
                }
                aria-hidden
              />
              <span className="tape">{p.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
