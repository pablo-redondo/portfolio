"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const PAGINAS = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];

export type HeaderProject = {
  slug: string;
  color: string;
  ink: string;
};

/**
 * Una pieza de chasis suelta sobre la página. Arriba del todo es ancha; al
 * bajar se recoge en el centro y el nombre se queda en las iniciales. La página
 * en la que estás va en color. Todo el movimiento es CSS.
 */
export function Header({ projects }: { projects: HeaderProject[] }) {
  const pathname = usePathname();
  const proyecto = projects.find((p) => pathname === `/proyectos/${p.slug}`);

  return (
    <header
      className="top"
      style={
        proyecto && ({ "--c": proyecto.color, "--k": proyecto.ink } as React.CSSProperties)
      }
    >
      <nav className="top-pieza" aria-label="Principal">
        {/* Partido en trozos, un lector de pantalla lo leería a trozos. */}
        <Link
          href="/"
          className="top-nombre"
          aria-label="Pablo Redondo, inicio"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          P<span className="top-pliegue">{"ablo "}</span>R<span className="top-pliegue">edondo</span>
        </Link>
        {PAGINAS.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            aria-current={pathname.startsWith(p.href) ? "page" : undefined}
          >
            {p.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
