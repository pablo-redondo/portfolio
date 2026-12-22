import { Plug } from "@/components/Plug";
import { GAPS } from "@/content/about";

/** Tomas libres. El cable va en gris porque el color es de los proyectos, y aquí no hay. */
export function FreePorts() {
  return (
    <ul className="free">
      {GAPS.map((g) => (
        <li key={g.title}>
          <span className="free-plate" aria-hidden>
            <i className="port-hole" />
            <span className="port-led" data-led="loading" />
            <span className="tape">Libre</span>
          </span>
          <span className="free-cable" aria-hidden>
            <Plug color="#8b938e" />
          </span>
          <div>
            <h3 className="d3">{g.title}</h3>
            <p className="mt-3">{g.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
