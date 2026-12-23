"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const NAV_ITEMS = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];

export type HeaderProject = { slug: string; label: string; color: string; ink: string };

/** Lo que asoma la clavija por debajo de la placa, en sus propias unidades. */
const BOTA = 27;

type Muelle = { x: number; v: number };

/** Un paso de muelle. Devuelve cuánto se está moviendo, para saber cuándo parar. */
function tirar(m: Muelle, meta: number, fuerza: number, freno: number) {
  m.v = (m.v + (meta - m.x) * fuerza) * freno;
  m.x += m.v;
  return Math.abs(m.v) + Math.abs(meta - m.x);
}

/**
 * La cabecera es un equipo más del armario, siempre a la vista. Un cable une
 * el nombre con la página en la que estás y se llena de color según bajas.
 * Donde no hay página que marcar (la portada, un 404) la clavija queda suelta.
 *
 * Los enlaces son enlaces normales; el cable es un SVG que se mide y se dibuja
 * al montar, sin pasar por React en cada fotograma.
 */
export function Header({ projects }: { projects: HeaderProject[] }) {
  const pathname = usePathname();
  const caja = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const bocas = useRef<(HTMLElement | null)[]>([]);
  const origen = useRef<HTMLElement>(null);
  const activa = NAV_ITEMS.findIndex((n) => pathname.startsWith(n.href));
  /** Puerto al que tiene que ir la clavija. -1 es suelta. */
  const destino = useRef(activa);
  const mover = useRef<() => void>(() => {});

  const proyecto = projects.find((p) => pathname === `/proyectos/${p.slug}`);

  useEffect(() => {
    destino.current = activa;
    mover.current();
  }, [activa, proyecto]);

  useEffect(() => {
    const el = caja.current;
    const lienzo = svg.current;
    if (!el || !lienzo) return;

    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const trazos = lienzo.querySelectorAll("path[data-c]");
    const lleno = lienzo.querySelectorAll<SVGPathElement>("path[data-lleno]");
    const guia = trazos[0] as SVGPathElement;
    const [clavijaA, clavijaB] = lienzo.querySelectorAll("[data-plug]");

    let ax = 0;
    let alto = 0;
    let escala = 1;
    let xs: number[] = [];
    let suelta = 0;
    let raf = 0;
    let listo = false;
    let antes = window.scrollY;
    const bx: Muelle = { x: 0, v: 0 };
    const by: Muelle = { x: 0, v: 0 };
    /** 0 enchufada, mirando arriba. 1 suelta, mirando a los puertos. */
    const libre: Muelle = { x: 0, v: 0 };
    const comba: Muelle = { x: 0, v: 0 };
    const vaiven: Muelle = { x: 0, v: 0 };

    const metas = () => {
      const i = destino.current;
      const x = i < 0 ? suelta : xs[i];
      return { x, y: i < 0 ? 24 * escala : 0, libre: i < 0 ? 1 : 0 };
    };

    const pintar = () => {
      const bota = BOTA * escala;
      const y0 = alto + bota;
      const giro = libre.x * 90;
      const rad = (giro * Math.PI) / 180;
      const px = bx.x;
      const py = alto + by.x;
      // Por dónde le sale el cable a la clavija, según hacia dónde mire.
      const ex = px - Math.sin(rad) * bota;
      const ey = py + Math.cos(rad) * bota;
      const ancho = ex - ax;
      const hondo = Math.min(15, 7 + Math.abs(ancho) * 0.03) * (escala + 0.25) + comba.x;
      const mx = ax + ancho / 2 + vaiven.x;
      const my = Math.max(alto + 6, Math.max(y0, ey) + hondo);
      const k = (my - y0) * 0.95;
      const kb = (my - ey) * 0.95;
      const n = (v: number) => v.toFixed(1);
      const d =
        `M${n(ax)} ${n(y0)}C${n(ax)} ${n(y0 + k)} ${n(mx - ancho * 0.36)} ${n(my)} ${n(mx)} ${n(my)}` +
        `C${n(mx + ancho * 0.36)} ${n(my)} ${n(ex - Math.sin(rad) * 46)} ${n(ey + Math.cos(rad) * kb)} ${n(ex)} ${n(ey)}`;
      trazos.forEach((t) => t.setAttribute("d", d));

      const tope = document.documentElement.scrollHeight - window.innerHeight;
      const leido = tope > 0 ? Math.min(1, Math.max(0, window.scrollY / tope)) : 0;
      const largo = guia.getTotalLength();
      lleno.forEach((t) => {
        t.style.strokeDasharray = `${n(largo * leido)} 9999`;
        t.style.visibility = leido > 0.002 ? "visible" : "hidden";
      });
      el.toggleAttribute("data-fin", leido > 0.995);

      clavijaA.setAttribute("transform", `translate(${n(ax)} ${n(alto)}) scale(${escala})`);
      clavijaB.setAttribute(
        "transform",
        `translate(${n(px)} ${n(py)}) rotate(${n(giro)}) scale(${escala})`,
      );
    };

    const paso = () => {
      const m = metas();
      let energia = tirar(bx, m.x, 0.09, 0.72);
      // Para cambiar de toma primero hay que salir de la que está.
      energia += tirar(by, m.y + Math.min(24 * escala, Math.abs(m.x - bx.x) * 0.6), 0.16, 0.66);
      energia += tirar(libre, m.libre, 0.07, 0.78) * 20;
      energia += tirar(comba, 0, 0.045, 0.9);
      energia += tirar(vaiven, 0, 0.035, 0.92);
      pintar();
      raf = energia > 0.3 ? requestAnimationFrame(paso) : 0;
    };
    const despertar = () => {
      if (!listo) return;
      if (quieto) {
        colocar();
        return;
      }
      if (!raf) raf = requestAnimationFrame(paso);
    };
    mover.current = despertar;

    const colocar = () => {
      const m = metas();
      Object.assign(bx, { x: m.x, v: 0 });
      Object.assign(by, { x: m.y, v: 0 });
      Object.assign(libre, { x: m.libre, v: 0 });
      pintar();
    };

    const medir = () => {
      const r = el.getBoundingClientRect();
      const centro = (b: HTMLElement | null) => {
        const c = b!.getBoundingClientRect();
        return c.left - r.left + c.width / 2;
      };
      const grande = r.width >= 700;
      alto = r.height;
      escala = grande ? 0.72 : 0.5;
      lienzo.style.setProperty("--g", grande ? "9px" : "6px");
      ax = centro(origen.current);
      xs = bocas.current.map(centro);
      suelta = Math.max(ax + 60, xs[0] - (grande ? 96 : 44));
      if (!raf) colocar();
      lienzo.style.visibility = "visible";
      listo = true;
    };

    // La página pasa por debajo y mueve el aire: al bajar, el cable sube.
    const alDesplazar = () => {
      const dy = window.scrollY - antes;
      antes = window.scrollY;
      if (!listo) return;
      if (quieto) {
        pintar();
        return;
      }
      // Un salto (cambiar de página, un ancla) no es un tirón.
      if (Math.abs(dy) < 400) {
        comba.v = Math.max(-5, Math.min(5, comba.v - dy * 0.035));
        vaiven.v = Math.max(-7, Math.min(7, vaiven.v + dy * 0.05));
      }
      despertar();
    };

    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    // La etiqueta del proyecto y la llegada de la fuente desplazan los puertos.
    bocas.current.forEach((b) => b?.parentElement && ro.observe(b.parentElement));
    // El alto de la página decide cuánto se ha leído, y cambia al cargar.
    ro.observe(document.body);
    document.fonts?.ready.then(medir);
    window.addEventListener("scroll", alDesplazar, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", alDesplazar);
    };
  }, []);

  const probar = (i: number) => {
    destino.current = i;
    mover.current();
  };

  return (
    <header
      className="top"
      style={
        proyecto && ({ "--c": proyecto.color, "--k": proyecto.ink } as React.CSSProperties)
      }
    >
      <div className="wrap">
        <div ref={caja} className="top-in">
          <svg ref={svg} aria-hidden className="top-cable" style={{ visibility: "hidden" }}>
            <g fill="none" strokeLinecap="round">
              <path data-c className="top-sombra" />
              <path data-c className="top-borde" />
              <path data-c className="top-gris" />
              <path data-c data-lleno className="top-borde top-lleno" />
              <path data-c data-lleno className="top-color" />
              <path data-c className="top-brillo" />
            </g>
            {["a", "b"].map((id) => (
              <g data-plug key={id}>
                <rect x="-13" y="-24" width="26" height="28" rx="2" fill="#e9ece8" />
                <path
                  d="M-9 -23V-12M-5.4 -23V-12M-1.8 -23V-12M1.8 -23V-12M5.4 -23V-12M9 -23V-12"
                  stroke="#c79a2a"
                  strokeWidth="1.7"
                />
                <path d="M-8 28h16l6 -26v-5h-28v5z" className="top-bota" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
          <div className="top-placa">
            <Link href="/" className="top-name" aria-label="Pablo Redondo, inicio">
              <span>
                Pablo<span className="top-apellido"> Redondo</span>
              </span>
              <i className="top-boca" ref={origen} aria-hidden />
            </Link>
            <nav aria-label="Principal" onPointerLeave={() => probar(activa)}>
              {NAV_ITEMS.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={i === activa ? "page" : undefined}
                  onPointerEnter={(e) => e.pointerType !== "touch" && probar(i)}
                  onFocus={() => probar(i)}
                  onBlur={() => probar(activa)}
                >
                  <span className="top-rotulo">
                    <i className="port-led" data-led={i === activa ? "up" : undefined} aria-hidden />
                    {item.label}
                    {i === 0 && proyecto && <span className="tape">{proyecto.label}</span>}
                  </span>
                  <i
                    className="top-boca"
                    ref={(b) => {
                      bocas.current[i] = b;
                    }}
                    aria-hidden
                  />
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
