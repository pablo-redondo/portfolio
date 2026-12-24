import type { Metadata } from "next";
import Link from "next/link";
import { Stripes } from "@/components/Stripes";
import { Titular } from "@/components/Titular";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <div className="wrap flex-1 pt-32 pb-20 md:pt-44">
        <Titular as="h1" className="d1">Aquí no hay nada enchufado</Titular>
        <p className="lead mt-8 max-w-xl">
          Esta página no existe. Puede que el enlace esté mal o que la haya movido de sitio.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/proyectos" className="btn">
            Ver los proyectos
          </Link>
          <Link href="/" className="btn btn-line">
            Volver al inicio
          </Link>
        </div>
      </div>
      <Stripes />
    </div>
  );
}
