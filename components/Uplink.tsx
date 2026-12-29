import Link from "next/link";
import { Plug } from "@/components/Plug";
import { Shot } from "@/components/Shot";
import { projects } from "@/content/projects";

const N = projects.length;
// En milésimas del ancho: los puertos van juntos en el centro del equipo y
// las ventanas se reparten por toda la fila.
const puerto = (i: number) => 500 + (i - (N - 1) / 2) * 62;
const ventana = (i: number) => ((i + 0.5) * 1000) / N;
// Lo que cuelga cada ventana por debajo de la fila, en las mismas milésimas.
const BAJA = [0, 44, 19];
// Contado desde el borde más cercano: las dos mitades son un espejo.
const baja = (i: number) => BAJA[Math.min(i, N - 1 - i) % 3];
const ALTO = 150;
const RADIO = 39;

/**
 * Del puerto baja a su carril, va hasta su ventana y vuelve a bajar. El de más
 * afuera va por el carril de arriba: así no se cruza ninguno. Todo en un solo
 * trazo, porque hecho a trozos se veía el empalme.
 */
function trazo(i: number) {
  const [x, a] = [puerto(i), ventana(i)];
  const fin = ALTO + baja(i);
  if (x === a) return `M${x} 0V${fin}`;
  // Los del centro casi no se apartan: no caben dos cuartos de círculo y el cable hacía un nudo.
  if (Math.abs(a - x) < RADIO * 2) return `M${x} 0V26C${x} 92 ${a} 58 ${a} 124V${fin}`;
  const s = Math.sign(a - x);
  const y = 45 + Math.min(i, N - 1 - i) * 22;
  const arco = (giro: number) => `A${RADIO} ${RADIO} 0 0 ${giro} `;
  return (
    `M${x} 0V${y - RADIO}${arco(s > 0 ? 0 : 1)}${x + s * RADIO} ${y}` +
    `H${a - s * RADIO}${arco(s > 0 ? 1 : 0)}${a} ${y + RADIO}V${fin}`
  );
}

/**
 * El titular, dibujado: de un equipo de red salen los cables y al final de
 * cada uno hay una aplicación. El frontal del equipo son los datos personales.
 */
export function Uplink({
  facts,
}: {
  facts: { label: string; value: string; wait?: boolean }[];
}) {
  return (
    <div className="uplink">
      <div className="uplink-box">
        <dl>
          {facts.map((f) => (
            <div key={f.label}>
              <dt>
                {f.wait && (
                  <span className="port-led" data-led="loading" aria-hidden />
                )}
                {f.label}
              </dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="uplink-ports" aria-hidden>
          {projects.map((p, i) => (
            <span
              key={p.slug}
              style={{ "--x": `${puerto(i) / 10}%` } as React.CSSProperties}
            >
              <i className="port-hole" />
              <Plug color={p.cable.color} />
            </span>
          ))}
        </div>
      </div>

      <svg
        className="uplink-fan cable-draw"
        viewBox={`0 0 1000 ${ALTO}`}
        aria-hidden
      >
        {projects.map((p, i) => {
          const d = trazo(i);
          return (
            <g
              key={p.slug}
              fill="none"
              style={{ "--i": i } as React.CSSProperties}
            >
              <path
                data-c=""
                d={d}
                pathLength={1}
                stroke="rgb(20 22 23 / 0.16)"
                strokeWidth={11}
                transform="translate(4 7)"
              />
              <path
                data-c=""
                d={d}
                pathLength={1}
                stroke={`color-mix(in oklab, ${p.cable.color}, black 26%)`}
                strokeWidth={11}
              />
              <path
                data-c=""
                d={d}
                pathLength={1}
                stroke={p.cable.color}
                strokeWidth={8.6}
              />
              <path
                data-c=""
                d={d}
                pathLength={1}
                stroke="rgb(255 255 255 / 0.45)"
                strokeWidth={1.6}
                transform="translate(-1.6 -1.6)"
              />
            </g>
          );
        })}
      </svg>

      <ul
        className="uplink-apps"
        aria-label="Proyectos"
        style={{ "--n": N } as React.CSSProperties}
      >
        {projects.map((p, i) => (
          <li
            key={p.slug}
            style={
              {
                "--c": p.cable.color,
                "--k": p.cable.ink,
                "--i": i,
                "--baja": `${baja(i) / 10}cqw`,
              } as React.CSSProperties
            }
          >
            <span className="cabo" aria-hidden />
            <Link href={`/proyectos/${p.slug}`} className="app">
              <span className="app-bar">{p.label}</span>
              <Shot
                image={p.ficha}
                sizes="(min-width: 900px) 13vw, 6rem"
                decorative
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
