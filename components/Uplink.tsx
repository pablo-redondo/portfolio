import Link from "next/link";
import { Plug } from "@/components/Plug";
import { Shot } from "@/components/Shot";
import { projects } from "@/content/projects";

const N = projects.length;
// En milésimas del ancho: los puertos van juntos en el centro del equipo y
// las ventanas se reparten por toda la fila.
const puerto = (i: number) => 500 + (i - (N - 1) / 2) * 62;
const ventana = (i: number) => ((i + 0.5) * 1000) / N;

/**
 * El titular, dibujado: de un equipo de red salen los cables y al final de
 * cada uno hay una aplicación. El frontal del equipo son los datos personales.
 */
export function Uplink({ facts }: { facts: { label: string; value: string; wait?: boolean }[] }) {
  return (
    <div className="uplink">
      <div className="uplink-box">
        <dl>
          {facts.map((f) => (
            <div key={f.label}>
              <dt>
                {f.wait && <span className="port-led" data-led="loading" aria-hidden />}
                {f.label}
              </dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
        <div className="uplink-ports" aria-hidden>
          {projects.map((p, i) => (
            <span key={p.slug} style={{ "--x": `${puerto(i) / 10}%` } as React.CSSProperties}>
              <i className="port-hole" />
              <Plug color={p.cable.color} />
            </span>
          ))}
        </div>
      </div>

      <svg className="uplink-fan" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden>
        {projects.map((p, i) => {
          const d = `M${puerto(i)} 0C${puerto(i)} 62 ${ventana(i)} 38 ${ventana(i)} 100`;
          return (
            <g key={p.slug} fill="none" vectorEffect="non-scaling-stroke">
              <path d={d} stroke={`color-mix(in oklab, ${p.cable.color}, black 26%)`} strokeWidth={13} />
              <path d={d} stroke={p.cable.color} strokeWidth={10} />
            </g>
          );
        })}
      </svg>

      <ul className="uplink-apps" aria-label="Proyectos">
        {projects.map((p, i) => (
          <li
            key={p.slug}
            style={
              { "--c": p.cable.color, "--k": p.cable.ink, "--i": i } as React.CSSProperties
            }
          >
            <Link href={`/proyectos/${p.slug}`} className="app">
              <span className="app-bar">{p.label}</span>
              <Shot image={p.images[0]} sizes="(min-width: 900px) 13vw, 6rem" decorative />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
