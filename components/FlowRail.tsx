import type { FlowStep } from "@/content/types";

/** El proyecto por dentro: un paquete pasa por cada equipo y enciende su luz al llegar. */
export function FlowRail({ steps }: { steps: FlowStep[] }) {
  return (
    <div className="flow" style={{ "--n": steps.length } as React.CSSProperties}>
      <span className="flow-via" aria-hidden>
        <i />
      </span>
      <ol>
        {steps.map((s, i) => (
          <li key={s.name} style={{ "--i": i } as React.CSSProperties}>
            <span className="flow-toma" aria-hidden>
              <span className="port-led" data-led="up" />
            </span>
            <h3 className="d3">{s.name}</h3>
            <p className="flow-where">{s.where}</p>
            <p>{s.detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
