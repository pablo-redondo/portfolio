"use client";

import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import { useMontaje } from "@/hooks/useMontaje";

/**
 * El contenido, con un nombre de transición distinto en cada página: así la que
 * se va y la que llega son dos piezas sueltas y cada una conserva su sitio. Con
 * el mismo nombre, la vieja daba un salto si venías con scroll.
 */
export function Pagina({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  useMontaje(pathname);
  const nombre = `pagina${pathname.replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <main
      id="contenido"
      className="flex-1"
      style={{ viewTransitionName: nombre, viewTransitionClass: "pagina" } as React.CSSProperties}
    >
      {children}
      {/* No pinta nada: sin un <ViewTransition> que cambie, React no anima la navegación. */}
      <ViewTransition key={pathname} enter="aviso" exit="aviso" default="none">
        <i className="aviso-pagina" aria-hidden />
      </ViewTransition>
    </main>
  );
}
