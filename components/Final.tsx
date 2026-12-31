import type { CaseStudyResult } from "@/content/types";

/**
 * Cómo acabó el proyecto: su dato en letras que llenan el renglón y tres cosas que contar debajo.
 * Era un párrafo de diez líneas y no lo leía nadie.
 */
export function Final({ result }: { result: CaseStudyResult }) {
  const { antes = "", numero, desde = 0, despues = "", medida } = result.cifra;
  return (
    <>
      <p
        className="cifra"
        style={{ "--em": medida[0], "--hueco": medida[1] } as React.CSSProperties}
      >
        <span className="sr-only">
          {antes}
          {numero}
          {despues}
        </span>
        <span aria-hidden>
          {antes}
          {numero !== undefined && (
            <i style={{ "--cuenta": numero, "--desde": desde } as React.CSSProperties} />
          )}
          {despues}
        </span>
      </p>
      <p className="lead prose">{result.pie}</p>
      <ul className="final-datos">
        {result.datos.map((d) => (
          <li key={d.title} className="sigue">
            <h3 className="d3">{d.title}</h3>
            <p>{d.text}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
