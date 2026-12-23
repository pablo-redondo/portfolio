"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Pablo Redondo" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];

export type HeaderProject = {
  slug: string;
  label: string;
  color: string;
  ink: string;
};

/**
 * La cabecera es una tira de cuatro casillas a todo lo ancho. La de la página
 * en la que estás se queda con más sitio y se llena de color según bajas; al
 * señalar otra, crece esa y las demás se estrechan. Es el eje de anchura de
 * Archivo, y todo el movimiento es CSS.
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
      <nav className="top-tira" aria-label="Principal">
        {NAV_ITEMS.map((item) => {
          const activa =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const rotulo = (
            <>
              <span>
                {item.href === "/" ? (
                  <>
                    Pablo<span className="top-apellido"> Redondo</span>
                  </>
                ) : (
                  item.label
                )}
              </span>
              {item.href === "/proyectos" && proyecto && <span className="top-proyecto">{proyecto.label}</span>}
            </>
          );
          return (
            <Link
              key={item.href}
              href={item.href}
              className="top-casilla"
              aria-current={activa ? "page" : undefined}
            >
              <span className="top-rotulo">{rotulo}</span>
              {/* La misma casilla en color, recortada por donde va la lectura:
                  así la letra cambia de tinta justo en el borde. */}
              {activa && (
                <span className="top-rotulo top-lleno" aria-hidden>
                  {rotulo}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
