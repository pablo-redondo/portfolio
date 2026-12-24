import type { Metadata } from "next";
import { AiGate } from "@/components/AiGate";
import { JobRack } from "@/components/JobRack";
import { StackMuro } from "@/components/StackMuro";
import { Titular } from "@/components/Titular";
import { Uplink } from "@/components/Uplink";
import { GAPS } from "@/content/about";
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
        <div className="mt-8 mb-12 md:mt-10 md:mb-16">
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
        <Uplink facts={FICHA} />
      </section>

      <section id="experiencia" className="placa live overflow-x-clip">
        <div className="wrap py-24 md:py-32">
          <Titular className="d2 mb-12">Dónde he trabajado</Titular>
          <JobRack />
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
              Cuanto más ancha la letra, en más proyectos la uso. Elige una y te digo por qué.
            </p>
          </div>
          <StackMuro />
        </div>
      </section>

      <section className="wrap py-24 md:py-32">
        <div className="cabeza">
          <Titular className="d2">Lo que todavía no sé hacer</Titular>
          <p className="lead soft">
            Lo relleno ya lo hago; lo hueco, todavía no. Prefiero decirlo yo antes de la entrevista.
          </p>
        </div>
        <ul className="faltas">
          {GAPS.map((g) => (
            <li key={g.falta}>
              <h3>
                {g.tengo && `${g.tengo} `}
                <span className="hueca" data-t={g.falta}>
                  <span>{g.falta}</span>
                </span>
              </h3>
              <p className="soft">{g.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
