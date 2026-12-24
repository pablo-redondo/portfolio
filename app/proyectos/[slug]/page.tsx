import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { CodeBlock, CodeDiff } from "@/components/Code";
import { EvalVsWorkerDemo } from "@/components/EvalVsWorkerDemo";
import { FlowRail } from "@/components/FlowRail";
import { MetricBars } from "@/components/MetricBars";
import { Plug } from "@/components/Plug";
import { Shot, esMovil } from "@/components/Shot";
import { StackPorts } from "@/components/StackPorts";
import { Swap } from "@/components/Swap";
import { Titular } from "@/components/Titular";
import { marca } from "@/content/marcas";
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
    // Cada sección lleva su línea de tiempo: con ella el índice sabe por dónde vas.
    <section
      id={id}
      className="case-section"
      style={{ viewTimelineName: `--${id}` } as React.CSSProperties}
    >
      <Titular className="d2">{title}</Titular>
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
  const siguientesMoviles = siguiente.images.filter(esMovil);
  const { caseStudy, timeline, metric } = project;
  const moviles = project.images.filter(esMovil);
  const [principal, ...resto] = project.images;

  const secciones = [
    { id: "contexto", label: "De dónde sale" },
    { id: "recorrido", label: "Por dentro" },
    ...(project.probar ? [{ id: "probar", label: "Probar la demo" }] : []),
    { id: "decisiones", label: "Decisiones" },
    { id: "reto", label: "Lo difícil" },
    ...(timeline ? [{ id: "fases", label: "Por fases" }] : []),
    { id: "resultado", label: "Cómo quedó" },
    { id: "stack", label: "Con qué está hecho" },
  ];

  return (
    <article
      className="case"
      style={{ "--c": project.cable.color, "--k": project.cable.ink } as React.CSSProperties}
    >
      <ViewTransition name={`campo-${project.slug}`} share="campo" default="none">
        <header
          className="field case-hero"
          data-hero-ink={project.cable.ink === "#ffffff" ? "light" : undefined}
        >
          <div className="wrap">
            <Titular as="h1" className="d1">{project.title}</Titular>
            {/* eslint-disable-next-line @next/next/no-img-element -- es un SVG en línea: no hay nada que optimizar. */}
            <img src={marca(project.slug)} alt="" width={64} height={64} className="case-marca" />
            <div className="case-datos">
              <p className="lead max-w-3xl">{project.tagline}</p>
              <div className="mt-6 flex flex-wrap gap-3">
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
            </div>
            <div className="case-art llega">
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
      </ViewTransition>

      <div className="case-body">
        <div className="case-cable" data-movil={moviles.length > 0 || undefined} aria-hidden>
          <span>
            <Plug color="var(--c)" />
          </span>
        </div>
        <div
          className="wrap case-grid"
          style={
            { timelineScope: secciones.map((s) => `--${s.id}`).join(", ") } as React.CSSProperties
          }
        >
          <nav className="case-nav" aria-label="Secciones">
            {secciones.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                <i
                  className="port-led"
                  style={{ animationTimeline: `--${s.id}` } as React.CSSProperties}
                  aria-hidden
                />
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
                    <h3 className="d3 sigue mb-3">Me quedé con</h3>
                    <ul className="rows rows-soft">
                      {caseStudy.audit.keep.map((t) => (
                        <li key={t} className="!py-2.5">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="d3 sigue mb-3">Tiré</h3>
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

            <Seccion id="recorrido" title={project.flow.title}>
              <FlowRail steps={project.flow.steps} />
            </Seccion>

            {moviles.length === 0 && resto.length > 0 && (
              <div className="case-section shots">
                {resto.map((img) => (
                  <Shot key={img.base} image={img} sizes="(min-width: 1000px) 56rem, 92vw" />
                ))}
              </div>
            )}

            {project.probar && (
              <Seccion id="probar" title="Probar la demo">
                <dl className="taps probar">
                  {project.probar.map((nota) => (
                    <div key={nota.title}>
                      <dt>{nota.title}</dt>
                      <dd>
                        <p className="soft">{nota.text}</p>
                        {nota.cuenta && (
                          <p className="cuenta">
                            <span>
                              Usuario <b>{nota.cuenta.usuario}</b>
                            </span>
                            <span>
                              Contraseña <b>{nota.cuenta.clave}</b>
                            </span>
                          </p>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Seccion>
            )}

            <Seccion id="decisiones" title="Decisiones">
              <div className="rows">
                {caseStudy.decisions.map((d) => (
                  <div key={d.title} className="decision">
                    <h3 className="d3">{d.title}</h3>
                    <Swap {...d.swap} />
                    <p className="prose">{d.detail}</p>
                    {d.code && <CodeDiff change={d.code} />}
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
                <ol className="phases">
                  {timeline.map((f) => (
                    <li key={f.order}>
                      <span className="port-led" data-led="up" aria-hidden />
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
              <StackPorts stack={project.stack} />
            </Seccion>
          </div>
        </div>
      </div>

      <ViewTransition name={`campo-${siguiente.slug}`} share="campo" default="none">
        <Link
          href={`/proyectos/${siguiente.slug}`}
          className="field next"
          transitionTypes={["proyecto"]}
          style={
            { "--c": siguiente.cable.color, "--k": siguiente.cable.ink } as React.CSSProperties
          }
        >
          <span className="case-toma" aria-hidden>
            <span className="port-led" data-led="up" />
          </span>
          <span className="wrap next-portada">
            <span className="lead">Siguiente proyecto</span>
            <Titular as="span" className="d1">
              {siguiente.title}
            </Titular>
            {/* eslint-disable-next-line @next/next/no-img-element -- es un SVG en línea: no hay nada que optimizar. */}
            <img src={marca(siguiente.slug)} alt="" width={64} height={64} className="case-marca" />
            <span className="next-datos">
              <span className="lead">{siguiente.frase}</span>
              <span className="btn">Ver el proyecto</span>
            </span>
            <span className="next-art">
              {siguientesMoviles.length > 0 ? (
                <span className="phones mx-auto max-w-4xl">
                  {siguientesMoviles.map((img) => (
                    <Shot key={img.base} image={img} sizes="(min-width: 900px) 18rem, 30vw" decorative />
                  ))}
                </span>
              ) : (
                <Shot image={siguiente.images[0]} sizes="(min-width: 88rem) 80rem, 92vw" decorative />
              )}
            </span>
          </span>
        </Link>
      </ViewTransition>
    </article>
  );
}
