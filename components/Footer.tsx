import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SITE } from "@/content/site";

const sinProtocolo = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

const VIAS = [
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
 * Una tira con cinco casillas: la firma, que lleva a la privacidad, y las cuatro formas de contacto.
 * Tuvo una toma y un cable en cada una, y era lo último que se veía en todas las páginas: con el
 * panel de la portada y su cierre, sobraban.
 */
export function Footer() {
  return (
    <footer className="live">
      <ul className="pie">
        <li className="pie-firma">
          <Link href="/privacidad">
            <Logo />
            <b>Privacidad</b>
            <span>© {new Date().getFullYear()} Pablo Redondo</span>
          </Link>
        </li>
        {VIAS.map((v) => (
          <li key={v.label}>
            <a
              href={v.href}
              download={v.descarga}
              {...(v.fuera && { target: "_blank", rel: "noopener noreferrer" })}
            >
              <b>{v.label}</b>
              <span>{v.detalle}</span>
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
