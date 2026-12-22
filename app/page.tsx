import Link from "next/link";
import { LiveStatus } from "@/components/LiveStatus";
import { PatchPanel, type PatchPort } from "@/components/PatchPanel";
import { ProjectTile } from "@/components/ProjectTile";
import { HABITS } from "@/content/about";
import { HOME_HERO } from "@/content/home";
import { projects } from "@/content/projects";
import { SITE } from "@/content/site";

// Solo lo que el panel necesita: es un componente de cliente, y pasarle los
// proyectos enteros mandaría todos los casos de estudio al navegador.
const PORTS: PatchPort[] = projects.map((p) => ({
  slug: p.slug,
  label: p.label,
  title: p.title,
  tagline: p.tagline,
  color: p.cable.color,
  ink: p.cable.ink,
}));

const DESPLIEGUES = projects.flatMap((p) =>
  p.demoUrl ? [{ slug: p.slug, title: p.title, url: p.demoUrl, color: p.cable.color }] : [],
);

// Una fila entera para el insignia y luego parejas 7/5 que se alternan.
const TAMANOS = ["full", "wide", "normal", "normal", "wide", "wide", "normal"] as const;

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <h1 className="d1">{HOME_HERO.headline}</h1>
          <div className="hero-intro">
            <p className="lead">{HOME_HERO.intro}</p>
            <div className="hero-actions">
              <a href={`mailto:${SITE.email}`} className="btn">
                Escríbeme
              </a>
              {SITE.cvUrl && (
                <a href={SITE.cvUrl} download className="btn btn-line">
                  Descargar CV
                </a>
              )}
            </div>
          </div>
          <PatchPanel ports={PORTS} />
        </div>
      </section>

      <section className="pt-24 pb-24 md:pt-36 md:pb-36">
        <div className="wrap">
          <div className="mb-10 grid items-end gap-6 md:mb-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <h2 className="d2">Siete proyectos, todos en marcha</h2>
            <p className="lead soft max-w-2xl">
              Cada uno cuenta qué decidí, qué se me complicó y cómo quedó. El código lo escribo
              dirigiendo a una IA (Claude); la arquitectura y las decisiones son mías.
            </p>
          </div>
          <div className="tiles">
            {projects.map((p, i) => (
              <ProjectTile key={p.slug} project={p} size={TAMANOS[i] ?? "normal"} />
            ))}
          </div>
        </div>
      </section>

      <section className="live py-20 md:py-28">
        <div className="wrap split">
          <div className="mb-10">
            <h2 className="d2">Si algo se cae, se ve aquí</h2>
            <p className="lead mt-5 max-w-md text-[var(--on-chassis-2)]">
              El servidor de esta web pide cada proyecto y enseña lo que contesta, también
              cuando falla. Es la misma lectura que enciende los LEDs de arriba.
            </p>
          </div>
          <LiveStatus items={DESPLIEGUES} />
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="wrap split">
          <div className="split-sticky mb-12">
            <h2 className="d2">Lo que me traigo de la red</h2>
            <p className="lead soft mt-5 max-w-md">
              Trabajo dando soporte a una red corporativa. Eso se nota en cómo programo.
            </p>
            <Link href="/sobre-mi" className="btn btn-line mt-7">
              Más sobre mí
            </Link>
          </div>
          <div className="rows">
            {HABITS.map((h) => (
              <article key={h.title}>
                <h3 className="d3">{h.title}</h3>
                <p className="prose soft mt-3">{h.body}</p>
                <Link href={h.href} className="link mt-4 inline-block">
                  {h.link}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Cierre />
    </>
  );
}

function Cierre() {
  return (
    <section
      className="field py-20 md:py-32"
      style={{ "--c": "#ffc917", "--k": "#141617" } as React.CSSProperties}
    >
      <div className="wrap">
        <h2 className="d1">Busco mi primer puesto como desarrollador.</h2>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${SITE.email}`} className="btn">
            Escríbeme
          </a>
          <Link href="/contacto" className="btn btn-line">
            Otras formas de contacto
          </Link>
        </div>
      </div>
    </section>
  );
}
