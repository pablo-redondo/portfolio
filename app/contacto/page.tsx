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
            <p className="lead mt-6 max-w-2xl">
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
            </ul>
          </div>
          <Telefono {...SITE.telefono} />
        </div>
      </section>
      {SITE.cvUrl && (
        <section className="cv">
          <div className="wrap">
            <div>
              <h2 className="d2">Mi CV, en una hoja</h2>
              <p className="lead mt-6 max-w-lg">
                Proyectos, tecnologías, experiencia y formación. Cada proyecto lleva el enlace a su
                demo.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={SITE.cvUrl} download className="btn">
                  Descargar el PDF
                </a>
                <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  Verlo aquí
                </a>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/cv-pablo-redondo.webp"
              alt="Vista previa del CV de Pablo Redondo"
              width={1000}
              height={1415}
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>
      )}
    </div>
  );
}
