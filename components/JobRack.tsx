import { Plug } from "@/components/Plug";
import { EXPERIENCE } from "@/content/experience";

/**
 * Cada trabajo es un equipo montado en el armario; sus puertos, lo que se
 * tocaba en él. Solo el actual está conectado.
 */
export function JobRack() {
  return (
    <ol className="rack">
      {EXPERIENCE.map((j) => (
        <li key={j.company + j.dates} className="unit" data-current={j.current}>
          <div>
            <h3 className="d3">{j.role}</h3>
            <p className="unit-tag">
              <b>{j.company}</b> {j.dates}
            </p>
          </div>
          <p>{j.detail}</p>
          <ul className="unit-ports" aria-label="Qué tocaba">
            {j.ports.map((p) => (
              <li key={p}>
                <span className="port-led" data-led={j.current ? "up" : undefined} aria-hidden />
                {p}
                <i className="port-hole" aria-hidden />
                {j.current && <Plug color="#aab1ac" />}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
