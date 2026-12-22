import type { Metadata } from "next";
import { CopyEmail } from "@/components/CopyEmail";
import { LooseCables } from "@/components/LooseCables";
import { SITE } from "@/content/site";

const TITLE = "Contacto";
const DESCRIPTION = "Contacta con Pablo Redondo: email, GitHub, LinkedIn y CV.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} · Pablo Redondo`, description: DESCRIPTION },
};

export default function ContactoPage() {
  return (
    <>
      <div className="hello">
        <div className="wrap">
          <div className="hello-text">
            <h1 className="d1">Hablemos</h1>
            <p className="lead mt-8 max-w-2xl">
              Busco mi primer puesto como desarrollador full-stack. Si crees que encajo, o quieres
              preguntarme algo de un proyecto, escríbeme. Contesto en menos de 24 horas.
            </p>
            <div className="mailbox mt-10 md:mt-12">
              <a href={`mailto:${SITE.email}`} className="mail">
                {SITE.email}
              </a>
              <CopyEmail value={SITE.email} />
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {SITE.linkedin && (
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line"
                >
                  LinkedIn
                </a>
              )}
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-line"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
        <LooseCables />
      </div>
      {SITE.cvUrl && (
        <section
          className="field cv"
          style={{ "--c": "#ffc917", "--k": "#141617" } as React.CSSProperties}
        >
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
    </>
  );
}
