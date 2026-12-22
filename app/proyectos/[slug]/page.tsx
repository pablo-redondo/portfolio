import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock, CodeDiff } from "@/components/Code";
import { EvalVsWorkerDemo } from "@/components/EvalVsWorkerDemo";
import { MetricBars } from "@/components/MetricBars";
import { Shot, esMovil } from "@/components/Shot";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} · Pablo Redondo`,
      description: project.tagline,
    },
  };
}

function Seccion({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="case-section">
      <h2 className="d2">{title}</h2>
      {children}
    </section>
  );
}

export default async function ProyectoPage({ params }: Props) {
  const { slug } = await params;
  const indice = projects.findIndex((p) => p.slug === slug);
  const project = projects[indice];
  if (!project) notFound();

  const siguiente = projects[(indice + 1) % projects.length];
  const { caseStudy, timeline, metric } = project;
  const moviles = project.images.filter(esMovil);
  const [principal, ...resto] = project.images;

  const secciones = [
    { id: "contexto", label: "De dónde sale" },
    { id: "decisiones", label: "Decisiones" },
    { id: "reto", label: "Lo difícil" },
    ...(timeline ? [{ id: "fases", label: "Por fases" }] : []),
    { id: "resultado", label: "Cómo quedó" },
    { id: "stack", label: "Con qué está hecho" },
  ];

  return (
    <article
      style={{ "--c": project.cable.color, "--k": project.cable.ink } as React.CSSProperties}
    >
      <header
        className="field case-hero"
        data-hero-ink={project.cable.ink === "#ffffff" ? "light" : undefined}
      >
        <div className="wrap">
          <h1 className="d1">{project.title}</h1>
          <div className="cols mt-8 mb-12 items-end md:mb-16">
            <div className="order-2 mt-5 flex flex-wrap gap-3 md:order-1 md:mt-0">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  Abrir la demo
                </a>
              )}
              {project.repos.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-line"
                >
                  {project.repos.length === 1 ? "Ver el código" : `Código: ${repo.label}`}
                </a>
              ))}
            </div>
            <div className="order-1 md:order-2">
              <p className="lead max-w-3xl">{project.tagline}</p>
              {project.demoNote && <p className="mt-4 max-w-2xl">{project.demoNote}</p>}
            </div>
          </div>
          <div className="case-art">
            {moviles.length > 0 ? (
              <div className="phones mx-auto max-w-4xl pb-[6%]">
                {moviles.map((img) => (
                  <Shot key={img.base} image={img} sizes="(min-width: 900px) 18rem, 30vw" priority />
                ))}
              </div>
            ) : (
              <Shot image={principal} sizes="(min-width: 88rem) 80rem, 92vw" priority />
            )}
          </div>
        </div>
      </header>

      <div className="case-body">
        <div className="case-cable" aria-hidden />
        <div className="wrap case-grid">
          <nav className="case-nav" aria-label="Secciones">
            {secciones.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.label}
              </a>
            ))}
          </nav>

          <div className="min-w-0">
            <Seccion id="contexto" title="De dónde sale">
              <p className="lead prose">{caseStudy.problem}</p>
              {caseStudy.audit && (
                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <div>
                    <h3 className="d3 mb-3">Me quedé con</h3>
                    <ul className="rows rows-soft">
                      {caseStudy.audit.keep.map((t) => (
                        <li key={t} className="!py-2.5">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="d3 mb-3">Tiré</h3>
                    <ul className="rows rows-soft">
                      {caseStudy.audit.cut.map((t) => (
                        <li key={t} className="soft !py-2.5 line-through">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </Seccion>

            {moviles.length === 0 && resto.length > 0 && (
              <div className="case-section grid gap-6 md:gap-10">
                {resto.map((img) => (
                  <Shot key={img.base} image={img} sizes="(min-width: 1000px) 60rem, 92vw" />
                ))}
              </div>
            )}

            <Seccion id="decisiones" title="Decisiones">
              <div className="rows">
                {caseStudy.decisions.map((d) => (
                  <div key={d.title}>
                    <h3 className="d3">{d.title}</h3>
                    <p className="prose mt-3">{d.detail}</p>
                    {d.code && (
                      <div className="mt-6">
                        <CodeDiff change={d.code} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Seccion>

            <Seccion id="reto" title="Lo difícil">
              <p className="lead prose mb-8">{caseStudy.challenge}</p>
              {project.slug === "codequest-rpg" && <EvalVsWorkerDemo />}
              {caseStudy.challengeCode && <CodeBlock {...caseStudy.challengeCode} />}
            </Seccion>

            {timeline && (
              <Seccion id="fases" title="Por fases">
                <ol className="rows rows-soft">
                  {timeline.map((f) => (
                    <li key={f.order} className="cols">
                      <h3 className="d3">{f.label}</h3>
                      <div>
                        <p className="font-semibold">{f.summary}</p>
                        <p className="soft mt-2">{f.detail}</p>
                        {f.commitRange && (
                          <p className="mt-2 font-mono text-[0.8125rem]">{f.commitRange}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>
              </Seccion>
            )}

            <Seccion id="resultado" title="Cómo quedó">
              {metric && (
                <div className="mb-8 max-w-2xl">
                  <MetricBars metric={metric} />
                </div>
              )}
              <p className="lead prose">{caseStudy.result}</p>
            </Seccion>

            <Seccion id="stack" title="Con qué está hecho">
              <dl className="rows rows-soft">
                {project.stack.map((t) => (
                  <div key={t.name} className="cols !py-4">
                    <dt className="font-bold">{t.name}</dt>
                    <dd className="soft">{t.why}</dd>
                  </div>
                ))}
              </dl>
            </Seccion>
          </div>
        </div>
      </div>

      <Link
        href={`/proyectos/${siguiente.slug}`}
        className="field next"
        style={
          { "--c": siguiente.cable.color, "--k": siguiente.cable.ink } as React.CSSProperties
        }
      >
        <svg className="case-plug" aria-hidden width="60" height="56" viewBox="0 0 60 56">
          <rect x="1" y="12" width="58" height="43" rx="3" fill="#050606" />
          <g transform="translate(29.5 14)">
            <rect x="-14" y="6" width="28" height="28" rx="2" fill="#e9ece8" />
            <path
              d="M-9 20V33M-5.4 20V33M-1.8 20V33M1.8 20V33M5.4 20V33M9 20V33"
              stroke="#c79a2a"
              strokeWidth="1.8"
            />
            <path d="M-8-14h16l6 16v6h-28v-6z" fill={project.cable.color} />
          </g>
        </svg>
        <span className="wrap block">
          <span className="lead">Siguiente proyecto</span>
          <span className="d1 mt-2 block">{siguiente.title}</span>
        </span>
      </Link>
    </article>
  );
}
