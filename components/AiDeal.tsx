import Link from "next/link";
import { Swap } from "@/components/Swap";
import { AI_CASE, AI_DEAL } from "@/content/about";
import { projects } from "@/content/projects";

/**
 * Quién hace qué: dos equipos y dos cables. Por el de arriba va lo que pido y
 * por el de abajo vuelve lo que escribe Claude; uno de cada varios paquetes no
 * llega a entrar. Los controles, uno a uno, están en `<AiGate>`.
 */
export function AiDeal() {
  const caso = projects.find((p) => p.slug === AI_CASE.slug);
  const swap = caso?.caseStudy.decisions.find((d) => d.title === AI_CASE.decision)?.swap;

  return (
    <>
      <div className="deal">
        <div className="deal-box" data-quien="ia">
          <h3 className="d3">Claude</h3>
          <ul>
            {AI_DEAL.ia.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
        <div className="deal-cables" aria-hidden>
          <span className="deal-via" data-va>
            <b>Lo que pido</b>
            <i />
            <i />
          </span>
          <span className="deal-via">
            <b>Lo que escribe</b>
            <i />
            <i />
            <i data-cae />
          </span>
        </div>
        <div className="deal-box" data-quien="yo">
          <h3 className="d3">Yo</h3>
          <ul>
            {AI_DEAL.yo.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      {caso && swap && (
        <div
          className="deal-case"
          style={{ "--c": caso.cable.color, "--k": caso.cable.ink } as React.CSSProperties}
        >
          <div>
            <h3 className="d3">{AI_CASE.title}</h3>
            <p className="soft mt-3 max-w-xl">{AI_CASE.body}</p>
            <Link href={`/proyectos/${caso.slug}`} className="link mt-4 inline-block">
              Ver {caso.title}
            </Link>
          </div>
          <Swap from={swap.from} to={swap.to} />
        </div>
      )}
    </>
  );
}
