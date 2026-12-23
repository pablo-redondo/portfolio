import Link from "next/link";
import { Plug } from "@/components/Plug";

type Props = {
  /** Sin `href` es solo la tira: va dentro de algo que ya es un enlace entero. */
  href?: string;
  children: React.ReactNode;
  detalle?: React.ReactNode;
  /** El del proyecto al que lleva. Lo que no es de un proyecto va en gris. */
  color?: string;
  /** Varios cables en uno, para lo que lleva a todos los proyectos. */
  mazo?: string[];
  led?: string;
  fuera?: boolean;
};

/**
 * La forma de pasar de un sitio a otro en toda la web: una toma con su cable a
 * medio meter, pegada a la pieza de la que sale. Al señalarla, se enchufa.
 */
export function Toma({ href, children, detalle, color, mazo, led, fuera }: Props) {
  const style = {
    ...(color && { "--cable": color }),
    ...(mazo && {
      "--mazo": `linear-gradient(${mazo
        .map((c, i) => `${c} ${(i / mazo.length) * 100}% ${((i + 1) / mazo.length) * 100}%`)
        .join(", ")})`,
    }),
  } as React.CSSProperties;

  const dentro = (
    <>
      <span className="port-led" data-led={led} aria-hidden />
      <span className="toma-letra">
        <span className="toma-texto">{children}</span>
        {detalle && <span className="toma-detalle">{detalle}</span>}
      </span>
      <span className="toma-boca" data-mazo={mazo && ""} aria-hidden>
        <i className="port-hole" />
        <span className="toma-cable">
          <Plug color="var(--cable, #8b938e)" />
        </span>
      </span>
    </>
  );

  if (!href) {
    return (
      <span className="toma" style={style}>
        {dentro}
      </span>
    );
  }
  if (fuera) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="toma" style={style}>
        {dentro}
      </a>
    );
  }
  return (
    <Link href={href} className="toma" style={style}>
      {dentro}
    </Link>
  );
}
