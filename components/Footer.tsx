import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Plug } from "@/components/Plug";
import { SITE } from "@/content/site";

const sinProtocolo = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

const TOMAS = [
  { label: "Email", detalle: SITE.email, href: `mailto:${SITE.email}` },
  { label: "GitHub", detalle: sinProtocolo(SITE.github).replace("github.com/", ""), href: SITE.github, fuera: true },
  ...(SITE.linkedin
    ? [{ label: "LinkedIn", detalle: sinProtocolo(SITE.linkedin).replace("linkedin.com/", ""), href: SITE.linkedin, fuera: true }]
    : []),
  ...(SITE.cvUrl
    ? [{ label: "CV", detalle: "PDF, una hoja", href: SITE.cvUrl, descarga: true }]
    : []),
] as { label: string; detalle: string; href: string; fuera?: boolean; descarga?: boolean }[];

/**
 * Cinco casillas iguales a todo lo ancho. La primera lleva puesta la tapa, con el logotipo: ahí no se conecta
 * nada, es la firma y el enlace a la privacidad. Las otras cuatro son las tomas de contacto.
 */
export function Footer() {
  return (
    <footer className="live">
      <ul className="pie-tomas">
        <li className="pie-firma">
          <Link href="/privacidad">
            <span className="pie-boca" aria-hidden>
              <i className="port-led" />
              <i className="port-hole" />
              <span className="pie-tapa">
                <Logo />
              </span>
            </span>
            <span className="d3">Privacidad</span>
            <span className="pie-detalle">© {new Date().getFullYear()} Pablo Redondo</span>
          </Link>
        </li>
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
    </footer>
  );
}
