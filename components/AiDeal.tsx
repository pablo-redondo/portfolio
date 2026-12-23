import { Toma } from "@/components/Toma";
import { AI_CASE, AI_DEAL } from "@/content/about";
import { projects } from "@/content/projects";

/**
 * Quién hace qué: dos equipos y dos cables. Por el de arriba va lo que pido y
 * por el de abajo vuelve lo que escribe Claude; uno de cada varios paquetes no
 * llega a entrar. Los controles, uno a uno, están en `<AiGate>`.
 */
export function AiDeal() {
  const caso = projects.find((p) => p.slug === AI_CASE.slug);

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

      {caso && (
        <div
          className="deal-case"
          style={{ "--c": caso.cable.color, "--k": caso.cable.ink } as React.CSSProperties}
        >
          <div className="deal-cuerpo">
            <div>
              <h3 className="d2">
                {AI_CASE.title.map((frase) => (
                  <span key={frase} className="block">
                    {frase}{" "}
                  </span>
                ))}
              </h3>
              <p className="mt-6 max-w-xl">{AI_CASE.body}</p>
            </div>
            <Ticket />
          </div>
          <div className="tira">
            <Toma href={`/proyectos/${caso.slug}`} color={caso.cable.color}>
              Ver {caso.title}
            </Toma>
            <Toma href="/sobre-mi#workflow-ia">Ver cómo reviso lo que escribe</Toma>
          </div>
        </div>
      )}
    </>
  );
}

/** El mismo producto antes y después. Sin animación se ve ya comprado. */
function Ticket() {
  return (
    <div className="ticket">
      <p className="ticket-cabeza">Lista de la compra</p>
      <p className="ticket-fila" data-antes>
        <span>
          <span className="sr-only">Antes: </span>
          {AI_CASE.producto}
        </span>
        <b>{AI_CASE.antes}</b>
      </p>
      <p className="ticket-fila" data-ahora>
        <span>
          <span className="sr-only">Ahora: </span>
          {AI_CASE.producto}
        </span>
        <b>
          {AI_CASE.ahora} <small>≈{AI_CASE.antes}</small>
        </b>
      </p>
      <div className="ticket-envases" aria-hidden>
        {Array.from({ length: AI_CASE.envases }, (_, i) => (
          <svg key={i} viewBox="0 0 40 34" style={{ "--i": i } as React.CSSProperties}>
            <path d="M4 9h32l-4 23a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2z" fill="#fff" />
            <path d="M6.4 18h27.2l-1.6 9H8z" fill="var(--c)" />
            <rect x="1" y="2" width="38" height="8" rx="2.5" fill="var(--ink)" />
          </svg>
        ))}
      </div>
    </div>
  );
}
