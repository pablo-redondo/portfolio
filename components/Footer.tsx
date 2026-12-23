import Link from "next/link";
import { Plug } from "@/components/Plug";
import { SITE } from "@/content/site";

const sinProtocolo = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

const TOMAS = [
  { label: "Email", detalle: SITE.email, href: `mailto:${SITE.email}` },
  { label: "GitHub", detalle: sinProtocolo(SITE.github), href: SITE.github, fuera: true },
  ...(SITE.linkedin
    ? [{ label: "LinkedIn", detalle: sinProtocolo(SITE.linkedin).replace("linkedin.com/", ""), href: SITE.linkedin, fuera: true }]
    : []),
  ...(SITE.cvUrl
    ? [{ label: "CV", detalle: "Descargar el PDF, una hoja", href: SITE.cvUrl, descarga: true }]
    : []),
] as { label: string; detalle: string; href: string; fuera?: boolean; descarga?: boolean }[];

/** Cuatro tomas a todo lo ancho, que se ceden sitio como las casillas de la cabecera. */
export function Footer() {
  return (
    <footer className="live">
      <ul className="pie-tomas">
        {TOMAS.map((t) => (
          <li key={t.label}>
            <a
              href={t.href}
              download={t.descarga}
              {...(t.fuera && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <span className="pie-boca" aria-hidden>
                <i className="port-led" />
                <i className="port-hole" />
              </span>
              <span className="pie-cable" aria-hidden>
                <Plug color="#8b938e" />
              </span>
              <span className="d3">{t.label}</span>
              <span className="pie-detalle">{t.detalle}</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="wrap pie-legal">
        <span>© {new Date().getFullYear()} Pablo Redondo</span>
        <Link href="/privacidad" className="link">
          Privacidad
        </Link>
      </p>
    </footer>
  );
}
