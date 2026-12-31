import type { Metadata } from "next";
import { Acreditaciones } from "@/components/Acreditaciones";
import { AiGate } from "@/components/AiGate";
import { StackTeclado } from "@/components/StackTeclado";
import { Titular } from "@/components/Titular";
import { GAPS } from "@/content/about";
import { EXPERIENCE } from "@/content/experience";
import { SITE } from "@/content/site";

const TITLE = "Sobre mí";
const DESCRIPTION =
  "Desarrollador full-stack con experiencia en redes y soporte 24×7. De dónde vengo, cómo trabajo, cómo uso la IA y qué me falta por aprender.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: `${TITLE} · Pablo Redondo`, description: DESCRIPTION },
};

const FICHA = [
  { label: "Formación", value: "DAW (2024) y ASIR (2018)" },
  { label: "Ubicación", value: "Galicia, España" },
  { label: "Idiomas", value: "Español, gallego e inglés" },
  { label: "Busco", value: "Un equipo de desarrollo en Galicia o en remoto", wait: true },
];

export default function SobreMiPage() {
  return (
    <>
      <section className="wrap pt-32 pb-24 md:pt-44 md:pb-32">
        <Titular as="h1" className="d1">De mantener redes a construir aplicaciones</Titular>
        <div className="mt-8 md:mt-10">
          <p className="lead max-w-2xl">
            Trabajo en soporte de redes y me formé como desarrollador web. Hago proyectos
            completos, de la base de datos al despliegue, y me quedo con ellos después para
            arreglar lo que se rompe.
          </p>
          {SITE.cvUrl && (
            <a href={SITE.cvUrl} download className="btn mt-7">
              Descargar CV
            </a>
          )}
        </div>
        <dl className="datos">
          {FICHA.map((f) => (
            <div key={f.label}>
              <dt>
                {f.wait && <span className="port-led" data-led="loading" aria-hidden />}
                {f.label}
              </dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="experiencia" className="placa live overflow-x-clip">
        <div className="wrap py-24 md:py-32">
          <div className="cabeza">
            <Titular className="d2">Dónde he trabajado</Titular>
            <p className="lead">Dale la vuelta a cada acreditación y te cuento qué hacía.</p>
          </div>
          <Acreditaciones trabajos={EXPERIENCE} />
        </div>
      </section>

      <section
        id="workflow-ia"
        className="placa field overflow-x-clip"
        style={{ "--c": "#ffc917", "--k": "#141617" } as React.CSSProperties}
      >
        <div className="wrap py-24 md:py-32">
          <Titular className="d2">Cómo uso la IA</Titular>
          <p className="lead mt-5 max-w-2xl">
            Estos proyectos los he escrito dirigiendo a Claude. Voy bastante más rápido, y a cambio
            tengo que revisar mucho. Nada llega a main sin pasar por aquí.
          </p>
          <AiGate />
        </div>
      </section>

      <section className="placa live overflow-x-clip">
        <div className="wrap py-20 md:py-28">
          <div className="cabeza">
            <Titular className="d2">Con qué trabajo y por qué</Titular>
            <p className="lead">
              Cuanto más ancha la tecla, en más proyectos la uso. Pulsa una y te digo por qué.
            </p>
          </div>
          <StackTeclado />
        </div>
      </section>

      <section className="wrap py-24 md:py-32">
        <h2 className="aun">
          <span>Lo que</span> <span className="aun-todavia">todavía</span> <span>no sé hacer</span>
        </h2>
        <p className="lead soft sigue mt-5">Prefiero decirlo yo antes de la entrevista.</p>
        <ul className="faltas">
          {GAPS.map((g) => (
            <li key={g.title}>
              <h3 className="d3">{g.title}</h3>
              <dl>
                <div>
                  <dt>Tengo</dt>
                  <dd>{g.tengo}</dd>
                </div>
                <div data-falta>
                  <dt>Me falta</dt>
                  <dd>{g.falta}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
