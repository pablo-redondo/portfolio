import { EXPERIENCE } from "@/content/experience";

const PRIMERO = Math.min(...EXPERIENCE.map((j) => j.desde[0]));
/** Meses desde enero del primer año. */
const mes = ([ano, m]: readonly [number, number]) => (ano - PRIMERO) * 12 + m - 1;

/**
 * Los trabajos, a escala: cada barra ocupa en los años lo que duró. En amarillo, los de
 * desarrollo, igual que su rama en el CV.
 */
export function Trayecto() {
  const hoy = new Date();
  const total = mes([hoy.getFullYear(), hoy.getMonth() + 1]) + 1;
  const anos = Array.from({ length: hoy.getFullYear() - PRIMERO + 1 }, (_, i) => PRIMERO + i);

  return (
    <div className="trayecto" style={{ "--ano": `${(12 / total) * 100}%` } as React.CSSProperties}>
      <p className="trayecto-anos" aria-hidden>
        {anos.map((a) => (
          <span key={a} style={{ left: `${(((a - PRIMERO) * 12) / total) * 100}%` }}>
            {a}
          </span>
        ))}
      </p>
      <ol>
        {EXPERIENCE.map((j) => {
          const ini = mes(j.desde);
          const fin = j.hasta ? mes(j.hasta) + 1 : total;
          return (
            <li key={j.company + j.dates} className="puesto" data-dev={j.desarrollo}>
              <span className="puesto-via" aria-hidden>
                <i
                  style={
                    {
                      left: `${(ini / total) * 100}%`,
                      width: `${((fin - ini) / total) * 100}%`,
                    } as React.CSSProperties
                  }
                >
                  {!j.hasta && <span className="port-led" data-led="up" />}
                </i>
              </span>
              <h3>{j.company}</h3>
              <p className="puesto-que">
                <b>{j.role}</b>
                {j.dates}
              </p>
              <p>{j.detail}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
