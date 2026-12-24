import { Fragment } from "react";

/**
 * Titular que se abre: cada palabra entra estrecha y se ensancha hasta su sitio,
 * con el eje de anchura de Archivo. `data-t` reserva el hueco de la palabra ya
 * abierta; sin él, el texto cambiaba de línea mientras se movía.
 */
export function Titular({
  as: Etiqueta = "h2",
  className,
  children,
}: {
  as?: "h1" | "h2" | "span";
  className: string;
  children: string;
}) {
  return (
    <Etiqueta className={`titular ${className}`}>
      {/* También por el guion: «pablo-redondo.dev» de una pieza no cabe en un móvil. */}
      {children.split(/(?<=[ -])/).map((trozo, i) => {
        const palabra = trozo.trim();
        return (
          <Fragment key={i}>
            <span className="pal" data-t={palabra} style={{ "--i": i } as React.CSSProperties}>
              <span>{palabra}</span>
            </span>
            {trozo.endsWith(" ") ? " " : <wbr />}
          </Fragment>
        );
      })}
    </Etiqueta>
  );
}
