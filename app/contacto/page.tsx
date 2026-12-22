import type { Metadata } from "next";
import { CopyEmail } from "@/components/CopyEmail";
import { Stripes } from "@/components/Stripes";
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
    <div className="flex min-h-svh flex-col">
      <div className="wrap flex-1 pt-32 pb-20 md:pt-44">
        <h1 className="d1">Hablemos</h1>
        <p className="lead mt-8 max-w-2xl">
          Busco mi primer puesto como desarrollador full-stack. Si crees que encajo, o quieres
          preguntarme algo de un proyecto, escríbeme. Contesto en menos de 24 horas.
        </p>
        <div className="mt-14 md:mt-20">
          <a href={`mailto:${SITE.email}`} className="mail">
            {SITE.email}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyEmail value={SITE.email} />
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
            {SITE.cvUrl && (
              <a href={SITE.cvUrl} download className="btn btn-line">
                Descargar CV
              </a>
            )}
          </div>
        </div>
      </div>
      <Stripes />
    </div>
  );
}
