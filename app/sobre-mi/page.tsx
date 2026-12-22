import type { Metadata } from "next";
import { AI_RULES, GAPS } from "@/content/about";
import { EXPERIENCE } from "@/content/experience";
import { projects } from "@/content/projects";
import { SITE } from "@/content/site";
import { aboutStack } from "@/content/stack";
import { buildStackUsage } from "@/content/stack-usage";

const stackUsage = buildStackUsage(
  aboutStack.map((t) => t.name),
  projects,
);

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
  { label: "Busco", value: "Mi primer puesto como desarrollador" },
];

export default function SobreMiPage() {
  return (
    <>
      <section className="wrap pt-32 pb-24 md:pt-44 md:pb-32">
        <h1 className="d1">De mantener redes a construir aplicaciones</h1>
        <div className="split mt-10 md:mt-16">
          <dl className="rows rows-soft mb-10">
            {FICHA.map((f) => (
              <div key={f.label} className="!py-3">
                <dt className="soft">{f.label}</dt>
                <dd className="font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="lead max-w-2xl">
              Trabajo en soporte de redes y me formé como desarrollador web. Hago proyectos
              completos, de la base de datos al despliegue, y me quedo con ellos después para
              arreglar lo que se rompe.
            </p>
            {SITE.cvUrl && (
              <a href={SITE.cvUrl} download className="btn mt-8">
                Descargar CV
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="live py-20 md:py-28">
        <div className="wrap split">
          <h2 className="d2 split-sticky mb-10">Dónde he trabajado</h2>
          <ol>
            {EXPERIENCE.map((j) => (
              <li key={j.company + j.dates} className="border-t border-[#34393a] py-6">
                <h3 className="d3">{j.role}</h3>
                <p className="mt-1.5 text-[var(--on-chassis-2)]">
                  {j.company}. {j.dates}
                </p>
                <p className="prose mt-3">{j.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="workflow-ia"
        className="field py-20 md:py-28"
        style={{ "--c": "#ffc917", "--k": "#141617" } as React.CSSProperties}
      >
        <div className="wrap split">
          <div className="mb-10">
            <h2 className="d2">Cómo uso la IA</h2>
            <p className="lead mt-5 max-w-md">
              Estos proyectos los he escrito dirigiendo a Claude. Voy bastante más rápido, y a
              cambio tengo que revisar mucho. Estas son las reglas que sigo.
            </p>
          </div>
          <ul className="rows">
            {AI_RULES.map((r) => (
              <li key={r} className="d3">
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap split py-24 md:py-32">
        <h2 className="d2 mb-10">Lo que todavía no sé hacer</h2>
        <ul className="rows">
          {GAPS.map((g) => (
            <li key={g} className="lead">
              {g}
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-28 md:pb-40">
        <h2 className="d2 mb-10">Con qué trabajo y por qué</h2>
        <dl className="stack-grid">
          {aboutStack.map((t) => {
            const n = stackUsage.get(t.name) ?? 0;
            return (
              <div key={t.name}>
                <dt className="d3">{t.name}</dt>
                <dd>
                  <p className="soft mt-2">{t.why}</p>
                  <p className="mt-2 font-semibold">
                    {t.note
                      ? t.note.charAt(0).toUpperCase() + t.note.slice(1)
                      : `En ${n} ${n === 1 ? "proyecto" : "proyectos"}`}
                  </p>
                </dd>
              </div>
            );
          })}
        </dl>
      </section>
    </>
  );
}
