import type { Metadata } from "next";
import { Copiar } from "@/components/Copiar";
import { Telefono } from "@/components/Telefono";
import { Titular } from "@/components/Titular";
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
          <Titular as="h1" className="d1">Hablemos</Titular>
          <div className="hola-texto">
            <p className="lead max-w-2xl">
              Busco un equipo de desarrollo en Galicia o en remoto. Si crees que encajo, o quieres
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
              {/* En el móvil no hay sitio para la pieza del CV, y va aquí. */}
              {SITE.cvUrl && (
                <li className="vias-cv">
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
          {SITE.cvUrl && (
            <div className="aparato aparato-cv llega">
              {/* El botón «Abrir» lleva al mismo sitio: esto es solo para quien va con el ratón. */}
              <a
                href={SITE.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hoja"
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
              <div className="aparato-pie">
                <a href={SITE.cvUrl} download className="btn">
                  Descargar<span className="sr-only"> el CV</span>
                </a>
                <a href={SITE.cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                  Abrir<span className="sr-only"> el CV</span>
                </a>
              </div>
            </div>
          )}
          <Telefono {...SITE.telefono} />
        </div>
      </section>
    </div>
  );
}
