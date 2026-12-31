import { CodeDiff } from "@/components/Code";
import type { CaseStudyDecision } from "@/content/types";

/**
 * Las decisiones de un proyecto como los cambios de una pull request: lo que se quita y lo que se
 * pone. El porqué está dentro. Con todos abiertos la página pasaba de las doce pantallas, y lo que
 * se busca al llegar es la lista. No se cierran entre sí: al cerrarse el de arriba, el que
 * acababas de pulsar se iba de donde estaba.
 */
export function Decisiones({ decisiones }: { decisiones: CaseStudyDecision[] }) {
  return (
    <div className="cambios">
      {decisiones.map((d, i) => (
        <details key={d.title} className="cambio" open={i === 0}>
          <summary>
            <h3>{d.title}</h3>
            <span className="cambio-lineas">
              <span className="sr-only">En vez de: </span>
              <s>{d.swap.from}</s>
              <span className="sr-only">Elegí: </span>
              <b>{d.swap.to}</b>
            </span>
            <i className="cambio-mas" aria-hidden />
          </summary>
          <div className="cambio-cuerpo">
            <p>{d.detail}</p>
            {d.code && <CodeDiff change={d.code} />}
          </div>
        </details>
      ))}
    </div>
  );
}
