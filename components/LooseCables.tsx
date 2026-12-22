import { Plug } from "@/components/Plug";
import { projects } from "@/content/projects";

/** Los cables de los proyectos, sueltos y con la clavija al aire: falta enchufarlos. */
export function LooseCables() {
  return (
    <div className="loose" aria-hidden>
      {projects.map((p, i) => (
        <i key={p.slug} style={{ "--c": p.cable.color, "--i": i } as React.CSSProperties}>
          <Plug color={p.cable.color} />
        </i>
      ))}
    </div>
  );
}
