import { Plug } from "@/components/Plug";
import { projects } from "@/content/projects";
import { SITE } from "@/content/site";

/**
 * Los cables de los proyectos, sueltos bajo un panel vacío. Cada uno es un
 * enlace que abre el correo con el asunto puesto, y al señalarlo se enchufa.
 */
export function LooseCables() {
  return (
    <div className="loose">
      <p className="loose-panel">Pregúntame por un proyecto</p>
      <ul>
        {projects.map((p, i) => (
          <li
            key={p.slug}
            style={
              { "--c": p.cable.color, "--k": p.cable.ink, "--i": i } as React.CSSProperties
            }
          >
            <a
              className="jack"
              href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Una pregunta sobre ${p.title}`)}`}
            >
              <span className="port-led" aria-hidden />
              <span className="port-hole" aria-hidden />
              <span className="sr-only">Escríbeme sobre {p.title}</span>
            </a>
            <span className="loose-name" aria-hidden>
              Sobre {p.title}
            </span>
            <i aria-hidden>
              <Plug color={p.cable.color} />
              <span className="tape">{p.label}</span>
            </i>
          </li>
        ))}
      </ul>
    </div>
  );
}
