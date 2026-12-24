import type { TechCategory, TechChoice } from "@/content/types";
import { Plug } from "@/components/Plug";

const GRUPOS: { id: TechCategory; title: string }[] = [
  { id: "frontend", title: "Lo que se ve" },
  { id: "backend", title: "Lo que hay detrás" },
  { id: "infra", title: "Dónde corre" },
  { id: "tooling", title: "Lo que lo sujeta" },
];

/** El stack de un proyecto, enchufado: cada tecnología con su porqué. */
export function StackPorts({ stack }: { stack: TechChoice[] }) {
  return (
    <div className="grid gap-12">
      {GRUPOS.map((g) => {
        const piezas = stack.filter((t) => t.category === g.id);
        if (piezas.length === 0) return null;
        return (
          <section key={g.id}>
            <h3 className="d3 sigue mb-4">{g.title}</h3>
            <dl className="taps">
              {piezas.map((t) => (
                <div key={t.name}>
                  <dt>
                    <span className="tap" aria-hidden>
                      <span>
                        <Plug color="var(--c)" />
                      </span>
                      <i className="port-hole" />
                    </span>
                    {t.name}
                  </dt>
                  <dd className="soft">{t.why}</dd>
                </div>
              ))}
            </dl>
          </section>
        );
      })}
    </div>
  );
}
