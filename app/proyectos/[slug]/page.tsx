import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { CodeBlock } from "@/components/Code";
import { Capas } from "@/components/Capas";
import { Decisiones } from "@/components/Decisiones";
import { EvalVsWorkerDemo } from "@/components/EvalVsWorkerDemo";
import { Flecha } from "@/components/Flecha";
import { Final } from "@/components/Final";
import { FlowRail } from "@/components/FlowRail";
import { Rollo } from "@/components/Rollo";
import { Shot, esMovil } from "@/components/Shot";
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
  className = "",
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`case-section ${className}`}>
      <div className="wrap">
        <Titular className="d2">{title}</Titular>
        {children}
      </div>
    </section>
  );
}

export default async function ProyectoPage({ params }: Props) {
  const { slug } = await params;
  const indice = projects.findIndex((p) => p.slug === slug);
  const project = projects[indice];
  if (!project) notFound();

  const siguiente = projects[(indice + 1) % projects.length];
  const { caseStudy, timeline } = project;
  const moviles = project.images.filter(esMovil);
  const [principal, ...resto] = project.images;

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
        <Seccion id="contexto" title="De dónde sale">
          <p className="lead prose">{caseStudy.problem}</p>
          {caseStudy.audit && (
            <div className="auditoria">
              <div>
                <h3 className="d3 sigue">Me quedé con</h3>
                <ul>
                  {caseStudy.audit.keep.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <div data-fuera>
                <h3 className="d3 sigue">Tiré</h3>
                <ul>
                  {caseStudy.audit.cut.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Seccion>

        <Seccion id="recorrido" title={project.flow.title}>
          <FlowRail steps={project.flow.steps} />
        </Seccion>

        {moviles.length === 0 && resto.length === 1 && (
          <div className="wrap capturas monta">
            <Shot image={resto[0]} sizes="(min-width: 1300px) 1280px, 92vw" />
          </div>
        )}

        {moviles.length === 0 && resto.length > 1 && (
          <Rollo etiqueta={`Capturas de ${project.title}`} className="capturas">
            <ul>
              {resto.map((img) => (
                <li key={img.base}>
                  <Shot image={img} sizes="(min-width: 1000px) 62vw, 84vw" />
                </li>
              ))}
            </ul>
          </Rollo>
        )}

        {project.probar && (
          <Seccion id="probar" title="Probar la demo">
            <dl className="probar">
              {project.probar.map((nota) => (
                <div key={nota.title} className="sigue">
                  <dt className="d3">{nota.title}</dt>
                  <dd>
                    {nota.text}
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
          <Decisiones decisiones={caseStudy.decisions} />
        </Seccion>

        <Seccion id="reto" title="Lo difícil" className="placa live">
          <p className="lead prose">{caseStudy.challenge}</p>
          {project.slug === "codequest-rpg" && <EvalVsWorkerDemo />}
          {caseStudy.challengeCode && <CodeBlock {...caseStudy.challengeCode} />}
        </Seccion>

        {timeline && (
          <section id="fases" className="case-section">
            <div className="wrap">
              <Titular className="d2">Por fases</Titular>
            </div>
            <Rollo etiqueta="Las fases, en orden" className="historial">
              <ol>
                {timeline.map((f) => (
                  <li key={f.order}>
                    <h3 className="d3">{f.label}</h3>
                    {f.commitRange && <p className="historial-commit">{f.commitRange}</p>}
                    <p className="font-semibold">{f.summary}</p>
                    <p className="soft">{f.detail}</p>
                  </li>
                ))}
              </ol>
            </Rollo>
          </section>
        )}

        <Seccion id="resultado" title="Cómo quedó" className="field">
          <Final result={caseStudy.result} />
        </Seccion>

        <Seccion id="stack" title="Con qué está hecho">
          <Capas stack={project.stack} image={principal} />
        </Seccion>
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
          <span className="wrap next-fila">
            {/* eslint-disable-next-line @next/next/no-img-element -- es un SVG en línea: no hay nada que optimizar. */}
            <img src={marca(siguiente.slug)} alt="" width={64} height={64} className="next-marca" />
            <span className="next-nombre">
              Siguiente proyecto
              <Titular as="span" className="d2">
                {siguiente.title}
              </Titular>
            </span>
            {/* Dos flechas: al señalar, una sale por la derecha y la otra entra por la izquierda. */}
            <span className="next-ir">
              <Flecha />
              <Flecha />
            </span>
          </span>
        </Link>
      </ViewTransition>
    </article>
  );
}
