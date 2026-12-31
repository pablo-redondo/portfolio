import { Cubos } from "@/components/Cubos";
import type { CaseStudyResult } from "@/content/types";

/**
 * Cómo acabó el proyecto: su dato, dibujado en cubos, y tres cosas que contar. Fue un párrafo de
 * diez líneas, que no leía nadie, y luego letras a todo lo ancho, que eran demasiado.
 */
export function Final({ result }: { result: CaseStudyResult }) {
  const { antes = "", numero, desde = 0, despues = "" } = result.cifra;
  return (
    <>
      <div className="final-pieza monta">
        <div>
          <p className="cifra">
            <span className="sr-only">
              {antes}
              {numero}
              {despues}
            </span>
            <span aria-hidden>
              {antes}
              <i style={{ "--cuenta": numero, "--desde": desde } as React.CSSProperties} />
              {despues}
            </span>
          </p>
          <p className="lead">{result.pie}</p>
        </div>
        <Cubos {...result.cubos} />
      </div>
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
