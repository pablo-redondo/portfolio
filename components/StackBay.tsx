import { projects } from "@/content/projects";
import { aboutStack } from "@/content/stack";
import { buildStackUsage } from "@/content/stack-usage";

const uso = buildStackUsage(
  aboutStack.map((t) => t.name),
  projects,
);

// Cada cable baja hasta la última tecnología que usa su proyecto y ahí acaba.
const ultima = projects.map((p) =>
  aboutStack.findLastIndex((t) => uso.get(t.name)?.includes(p.slug)),
);

/**
 * El stack como un panel de parcheo: una fila por tecnología y un cable por
 * proyecto, enchufado en lo que usa. Es una tabla de verdad porque los
 * cables, sin verlos, son justo eso: qué proyecto usa qué.
 */
export function StackBay() {
  return (
    <table className="bay">
      <caption className="sr-only">Qué tecnologías usa cada proyecto</caption>
      <thead>
        <tr>
          <th scope="col">
            <span className="sr-only">Tecnología</span>
          </th>
          {projects.map((p) => (
            <th
              key={p.slug}
              scope="col"
              className="bay-head"
              style={{ "--c": p.cable.color, "--k": p.cable.ink } as React.CSSProperties}
            >
              <span>{p.label}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {aboutStack.map((t, fila) => (
          <tr key={t.name}>
            <th scope="row">
              <div className="bay-tech">
                <span className="d3">{t.name}</span>
                <span className="bay-why">
                  {t.why}
                  {t.note && <b> {t.note}</b>}
                </span>
              </div>
            </th>
            {projects.map((p, i) => {
              const usa = uso.get(t.name)?.includes(p.slug);
              return (
                <td
                  key={p.slug}
                  data-cable={fila < ultima[i] ? "sigue" : fila === ultima[i] ? "acaba" : undefined}
                  data-usa={usa || undefined}
                  style={{ "--c": p.cable.color } as React.CSSProperties}
                >
                  {usa && <span className="sr-only">Sí</span>}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
