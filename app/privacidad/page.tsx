import type { Metadata } from "next";
import { SITE } from "@/content/site";
import { Titular } from "@/components/Titular";

const TITLE = "Privacidad";
const DESCRIPTION = "Qué datos pasan por pablo-redondo.dev, para qué y cómo pedir que se borren.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} · Pablo Redondo`, description: DESCRIPTION },
};

/**
 * Cada punto describe lo que hay configurado de verdad: los registros del
 * Worker (`observability` en wrangler.jsonc), y la medición y la protección
 * contra bots de Cloudflare. Si cambia algo de eso, cambia esto y la fecha.
 */
const PUNTOS = [
  {
    title: "Quién responde",
    body: [
      `Pablo Redondo. Para cualquier cosa sobre tus datos, escríbeme a ${SITE.email}.`,
    ],
  },
  {
    title: "Al visitar la web",
    body: [
      "La web está en Cloudflare. Su servidor apunta cada petición con la dirección IP, la zona aproximada, el navegador y la página que pides. Lo uso para encontrar errores y para que nadie abuse de la web, y se borra solo en una semana.",
      "Cloudflare también cuenta cuántas visitas hay y cuánto tarda en cargar. Lo hace sin cookies y sin identificar a nadie, y está configurado para no medir a quien entra desde la Unión Europea.",
    ],
  },
  {
    title: "Cookies",
    body: [
      "No uso ninguna mía. Puede aparecer una de Cloudflare, cf_clearance, que sirve para distinguir a una persona de un bot. Es de seguridad, así que no hace falta pedirte permiso.",
    ],
  },
  {
    title: "Si me escribes",
    body: [
      "Tu correo llega a mi cuenta de Gmail. Lo uso para contestarte y para nada más: no lo paso a nadie ni te apunto a ninguna lista.",
    ],
  },
  {
    title: "Quién más lo ve",
    body: [
      "Cloudflare, que sirve la web, y Google, que guarda mi correo. Las dos son empresas de Estados Unidos y pueden tratar datos fuera de la Unión Europea.",
    ],
  },
  {
    title: "Tus derechos",
    body: [
      "Puedes pedirme ver tus datos, corregirlos, borrarlos u oponerte a que los use. Si crees que no lo hago bien, puedes reclamar ante la Agencia Española de Protección de Datos, en aepd.es.",
    ],
  },
  {
    title: "Las demos",
    body: [
      "Esto vale para pablo-redondo.dev. Cada proyecto tiene su propia dirección y funciona por su cuenta.",
    ],
  },
];

export default function PrivacidadPage() {
  return (
    <div className="wrap pt-32 pb-24 md:pt-44 md:pb-36">
      <Titular as="h1" className="d1">Privacidad</Titular>
      <p className="lead soft mt-8 max-w-2xl">
        Aquí no hay anuncios, formularios ni cuentas. Esto es lo poco que queda registrado y para
        qué sirve.
      </p>
      <dl className="privacidad mt-12 md:mt-16">
        {PUNTOS.map((p) => (
          <div key={p.title}>
            <dt className="d3">{p.title}</dt>
            <dd>
              {p.body.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <div className="sigue mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
        <a href={`mailto:${SITE.email}?subject=Privacidad`} className="btn">
          Escríbeme sobre tus datos
        </a>
        <p className="soft">Última revisión: diciembre de 2026</p>
      </div>
    </div>
  );
}
