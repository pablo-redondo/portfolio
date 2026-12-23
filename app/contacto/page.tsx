import type { Metadata } from "next";
import { Copiar } from "@/components/Copiar";
import { Telefono } from "@/components/Telefono";
import { SITE } from "@/content/site";

const TITLE = "Contacto";
const DESCRIPTION = "Contacta con Pablo Redondo: móvil, correo, LinkedIn, GitHub y CV.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} · Pablo Redondo`, description: DESCRIPTION },
};

const usuario = (url: string) => url.replace(/\/$/, "").split("/").pop();

export default function ContactoPage() {
  return (
    <div
      className="field"
      data-campo-entero
      style={{ "--c": "#ffc917", "--k": "#141617" } as React.CSSProperties}
    >
      <section className="hola">
        <div className="wrap">
          <div>
            <h1 className="d1">Hablemos</h1>
            <p className="lead max-w-2xl">
              Busco mi primer puesto como desarrollador full-stack. Si crees que encajo, o quieres
              preguntarme algo de un proyecto, llámame o escríbeme. Al correo contesto en menos de
              24 horas.
            </p>
            <ul className="vias">
              <li>
                <a href={`mailto:${SITE.email}`}>
                  <span>Correo</span>
                  <strong>{SITE.email}</strong>
                </a>
                <Copiar value={SITE.email} que="el correo" />
              </li>
              {SITE.linkedin && (
                <li>
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                    <span>LinkedIn</span>
                    <strong>{usuario(SITE.linkedin)}</strong>
                  </a>
                </li>
              )}
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                  <span>GitHub</span>
                  <strong>{usuario(SITE.github)}</strong>
                </a>
              </li>
              {SITE.cvUrl && (
                <li>
                  <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer">
                    <span>CV</span>
                    <strong>En una hoja, PDF</strong>
                  </a>
                  <a href={SITE.cvUrl} download className="btn">
                    Descargar<span className="sr-only"> el CV</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div className="mesa">
            {/* La misma dirección que la fila del CV: aquí es solo para quien va con el ratón. */}
            {SITE.cvUrl && (
              <a
                href={SITE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mesa-cv"
                tabIndex={-1}
                aria-hidden
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/cv-pablo-redondo.webp"
                  alt=""
                  width={1000}
                  height={1415}
                  loading="lazy"
                  decoding="async"
                />
              </a>
            )}
            <Telefono {...SITE.telefono} />
          </div>
        </div>
      </section>
    </div>
  );
}
