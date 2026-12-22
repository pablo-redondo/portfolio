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
            {SITE.cvUrl && (
              <a href={SITE.cvUrl} download className="btn btn-line">
                Descargar CV
              </a>
            )}
          </div>
        </div>
      </div>
      <LooseCables />
    </div>
  );
}
