"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Shot, esMovil } from "@/components/Shot";
import type { ProjectImage } from "@/content/types";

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
  image: ProjectImage;
};

/** Con menos, el menú salta al cruzar la cabecera camino de otra cosa. */
const ESPERA_MS = 110;

/**
 * La cabecera es una tira de cuatro casillas a todo lo ancho. La de la página
 * en la que estás se queda con más sitio y se llena de color según bajas; al
 * señalar otra, crece esa y las demás se estrechan. Es el eje de anchura de
 * Archivo, y todo el movimiento es CSS.
 *
 * Aquí solo hay estado para el menú de proyectos.
 */
export function Header({ projects }: { projects: HeaderProject[] }) {
  const pathname = usePathname();
  const espera = useRef(0);
  const [abierto, setAbierto] = useState(false);
  /** En qué página se abrió: al navegar, se cierra solo. */
  const [abiertoEn, setAbiertoEn] = useState(pathname);
  const proyecto = projects.find((p) => pathname === `/proyectos/${p.slug}`);
  const visible = abierto && abiertoEn === pathname;

  useEffect(() => () => window.clearTimeout(espera.current), []);

  const poner = (valor: boolean, ms = 0) => {
    window.clearTimeout(espera.current);
    espera.current = window.setTimeout(() => {
      setAbierto(valor);
      setAbiertoEn(pathname);
    }, ms);
  };

  return (
    <header
      className="top"
      data-abierto={visible || undefined}
      style={
        proyecto && ({ "--c": proyecto.color, "--k": proyecto.ink } as React.CSSProperties)
      }
      onPointerLeave={(e) => e.pointerType !== "touch" && poner(false, ESPERA_MS)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && poner(false)}
      onKeyDown={(e) => e.key === "Escape" && poner(false)}
    >
      <nav className="top-tira" aria-label="Principal">
        {NAV_ITEMS.map((item) => {
          const activa =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          const menu = item.href === "/proyectos";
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
              {menu && proyecto && <span className="top-proyecto">{proyecto.label}</span>}
            </>
          );
          return (
            <Link
              key={item.href}
              href={item.href}
              className="top-casilla"
              aria-current={activa ? "page" : undefined}
              data-menu={menu || undefined}
              onPointerEnter={(e) => e.pointerType !== "touch" && poner(menu, ESPERA_MS)}
              onFocus={(e) => e.currentTarget.matches(":focus-visible") && poner(menu)}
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
      {visible && (
        <ul className="top-bandas" aria-label="Todos los proyectos">
          {projects.map((p, i) => (
            <li
              key={p.slug}
              style={{ "--c": p.color, "--k": p.ink, "--i": i } as React.CSSProperties}
            >
              <Link href={`/proyectos/${p.slug}`} aria-current={p === proyecto ? "page" : undefined}>
                <span className="top-banda-nombre">{p.label}</span>
                <span className="top-banda-foto" data-movil={esMovil(p.image) || undefined}>
                  <Shot image={p.image} sizes="24rem" decorative priority />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
