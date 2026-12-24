import Link from "next/link";
import { Escudos } from "@/components/Escudos";
import { HabitScene } from "@/components/HabitScene";
import { HeroStage } from "@/components/HeroStage";
import { LiveStatus } from "@/components/LiveStatus";
import type { PatchPort } from "@/components/PatchPanel";
import { Plug } from "@/components/Plug";
import { esMovil } from "@/components/Shot";
import { Titular } from "@/components/Titular";
import { Toma } from "@/components/Toma";
import { HABITS } from "@/content/about";
import { marca } from "@/content/marcas";
import { HOME_HERO } from "@/content/home";
import { projects } from "@/content/projects";
import { SITE } from "@/content/site";

// Solo lo que el panel necesita: es un componente de cliente, y pasarle los
// proyectos enteros mandaría todos los casos de estudio al navegador.
const PORTS: PatchPort[] = projects.map((p) => ({
  slug: p.slug,
  label: p.label,
  title: p.title,
  logo: marca(p.slug),
  color: p.cable.color,
  ink: p.cable.ink,
  // Las de móvil son estrechas: con una sola quedaría un hueco.
  images: esMovil(p.images[0]) ? p.images : p.images.slice(0, 1),
}));

const DESPLIEGUES = projects.flatMap((p) =>
  p.demoUrl ? [{ slug: p.slug, title: p.title, url: p.demoUrl, color: p.cable.color }] : [],
);

export default function HomePage() {
  return (
    <>
      <HeroStage ports={PORTS}>
        <Titular as="h1" className="d1">{HOME_HERO.headline}</Titular>
        <div className="hero-intro">
          <p className="lead">{HOME_HERO.intro}</p>
          <div className="hero-actions">
            <Link href="/contacto" className="btn">
              Escríbeme
            </Link>
            {SITE.cvUrl && (
              <a href={SITE.cvUrl} download className="btn btn-line">
                Descargar CV
              </a>
            )}
          </div>
        </div>
      </HeroStage>

      <section className="pt-20 pb-24 md:pt-28 md:pb-36">
        <div className="wrap">
          <div className="cabeza">
            <Titular className="d2">Lo que me traigo de la red</Titular>
            <p className="lead soft">
              Trabajo dando soporte a una red corporativa. Eso se nota en cómo programo.
            </p>
          </div>
          <div className="habits">
            {HABITS.map((h) => {
              const cable = projects.find((p) => p.slug === h.slug)?.cable;
              return (
                <article
                  key={h.title}
                  className="habit monta"
                  style={cable && ({ "--c": cable.color, "--k": cable.ink } as React.CSSProperties)}
                >
                  <HabitScene id={h.scene} />
                  <Toma href={h.href} color={cable?.color}>
                    {h.link}
                  </Toma>
                  <h3 className="d3">{h.title}</h3>
                  <p className="soft mt-3">{h.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="placa live py-20 md:py-28">
        <div className="wrap">
          <div className="cabeza">
            <Titular className="d2">Si algo se cae, se ve aquí</Titular>
            <p className="lead text-[var(--on-chassis-2)]">
              El servidor de esta web pide cada proyecto y enseña lo que contesta, también cuando
              falla. Cada paquete va y vuelve al ritmo real de esa respuesta, veinte veces más
              despacio para que se vea.
            </p>
          </div>
          <LiveStatus items={DESPLIEGUES} />
        </div>
      </section>

      <section className="overflow-x-clip py-24 md:py-36">
        <div className="wrap">
          <div className="cabeza">
            <Titular className="d2">La IA escribe, yo decido</Titular>
            <p className="lead soft">
              Claude propone y escribe el código. Yo decido la arquitectura y los datos, digo qué se
              queda fuera y reviso cada diff. Nada llega a main sin que lo entienda.
            </p>
          </div>
          <Escudos />
        </div>
      </section>

      <Cierre />
    </>
  );
}

/** El botón es la propia toma: el cable llega con el scroll y se enchufa en ella. */
function Cierre() {
  return (
    <section
      className="placa field overflow-x-clip pt-20 pb-16 md:pt-32 md:pb-24"
      style={{ "--c": "#ffc917", "--k": "#141617" } as React.CSSProperties}
    >
      <div className="wrap">
        <Titular className="d1">Busco mi primer puesto como desarrollador.</Titular>
      </div>
      <div className="final">
        <span className="final-cable" aria-hidden>
          <Plug color="var(--ink)" />
        </span>
        <Link href="/contacto" className="final-toma">
          <span className="port-led" data-led="up" aria-hidden />
          <span>
            Escríbeme
            <small>Contesto en menos de 24 horas</small>
          </span>
        </Link>
      </div>
    </section>
  );
}
