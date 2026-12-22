import { AI_RULES } from "@/content/about";

/**
 * Un tramo del cable. Los paquetes salen huecos y se rellenan un tercio en
 * cada control; el que lleva `data-cae` no pasa el siguiente y se descuelga.
 * Todos los tramos duran lo mismo, así que al salir de uno entra en el otro.
 */
function Tramo({ nivel, cae }: { nivel: number; cae?: boolean }) {
  return (
    <span className="tramo" style={{ "--nivel": nivel } as React.CSSProperties} aria-hidden>
      <i />
      <i />
      <i />
      {cae && <i data-cae />}
    </span>
  );
}

export function AiGate() {
  return (
    <div className="gate">
      <p className="gate-from">
        <span className="gate-end">Claude</span>
        <Tramo nivel={0} cae />
      </p>
      <ol>
        {AI_RULES.map((r, i) => (
          <li key={r.title}>
            <Tramo nivel={i + 1} cae={i < AI_RULES.length - 1} />
            <h3 className="d3">{r.title}</h3>
            <p>{r.body}</p>
          </li>
        ))}
      </ol>
      <p className="gate-to">
        <span className="gate-end">main</span>
      </p>
    </div>
  );
}
