import { Plug } from "@/components/Plug";

/** Una decisión como un cambio de toma: el cable sale de la primera y acaba en la segunda. */
export function Swap({ from, to }: { from: string; to: string }) {
  return (
    <div className="swap">
      <p data-toma="antes">
        <span className="port-led" aria-hidden />
        <span className="sr-only">En vez de: </span>
        <s>{from}</s>
        <i className="port-hole" aria-hidden />
      </p>
      <p data-toma="ahora">
        <span className="port-led" data-led="up" aria-hidden />
        <span className="sr-only">Elegí: </span>
        <span>{to}</span>
        <i className="port-hole" aria-hidden />
      </p>
      <span className="swap-cable" aria-hidden>
        <Plug color="var(--c)" />
      </span>
    </div>
  );
}
