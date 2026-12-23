import Link from "next/link";
import { HabitScene } from "@/components/HabitScene";
import { HeroStage } from "@/components/HeroStage";
import { LiveStatus } from "@/components/LiveStatus";
import type { PatchPort } from "@/components/PatchPanel";
import { Plug } from "@/components/Plug";
import { ProjectTile } from "@/components/ProjectTile";
import { esMovil } from "@/components/Shot";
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
  // Las de móvil son estrechas: con una sola quedaría un hueco.
  images: esMovil(p.images[0]) ? p.images : p.images.slice(0, 1),
}));

const DESPLIEGUES = projects.flatMap((p) =>
  p.demoUrl ? [{ slug: p.slug, title: p.title, url: p.demoUrl, color: p.cable.color }] : [],
);

// Una fila entera para el insignia y luego parejas 7/5 que se alternan.
const TAMANOS = ["full", "wide", "normal", "normal", "wide", "wide", "normal"] as const;

export default function HomePage() {
  return (
    <>
      <HeroStage ports={PORTS}>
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
      </HeroStage>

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
        <div className="wrap">
          <div className="mb-10 grid items-end gap-6 md:mb-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <h2 className="d2">Si algo se cae, se ve aquí</h2>
            <p className="lead max-w-2xl text-[var(--on-chassis-2)]">
              El servidor de esta web pide cada proyecto y enseña lo que contesta, también cuando
              falla. Cada paquete va y vuelve al ritmo real de esa respuesta, veinte veces más
              despacio para que se vea.
            </p>
          </div>
          <LiveStatus items={DESPLIEGUES} />
        </div>
      </section>

      <section className="py-24 md:py-36">
        <div className="wrap">
          <div className="mb-10 grid items-end gap-6 md:mb-14 lg:grid-cols-[7fr_5fr] lg:gap-16">
            <h2 className="d2">Lo que me traigo de la red</h2>
            <div>
              <p className="lead soft max-w-md">
                Trabajo dando soporte a una red corporativa. Eso se nota en cómo programo.
              </p>
              <Link href="/sobre-mi" className="btn btn-line mt-6">
                Más sobre mí
              </Link>
            </div>
          </div>
          <div className="habits">
            {HABITS.map((h) => {
              const cable = projects.find((p) => p.slug === h.slug)?.cable;
              return (
                <article
                  key={h.title}
                  style={{ "--c": cable?.color, "--k": cable?.ink } as React.CSSProperties}
                >
                  <HabitScene id={h.scene} />
                  <h3 className="d3">{h.title}</h3>
                  <p className="soft mt-3">{h.body}</p>
                  <Link href={`/proyectos/${h.slug}`} className="link mt-4 inline-block">
                    {h.link}
                  </Link>
                </article>
              );
            })}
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
      className="field overflow-x-clip pt-20 pb-16 md:pt-32 md:pb-24"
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
      <div className="final" aria-hidden>
        <span className="final-cable">
          <Plug color="var(--ink)" />
        </span>
        <span className="final-toma">
          <span className="port-led" data-led="up" />
          Tu equipo
        </span>
      </div>
    </section>
  );
}
