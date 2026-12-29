import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { projects } from "@/content/projects";

/**
 * Estado real de cada despliegue.
 *
 * La comprobación va en el servidor por obligación, no por gusto: desde el
 * navegador una petición a otro origen devuelve una respuesta opaca, así que
 * no hay forma de saber si el servicio está arriba ni cuánto tardó.
 *
 * Se comprueba como mucho cada cinco minutos, para no lanzar una ronda de
 * peticiones contra los despliegues cada vez que alguien abre la página. La
 * última ronda se guarda en KV además de en memoria: Cloudflare reparte las
 * visitas entre muchas copias del Worker y la memoria de una no la ve otra.
 *
 * Va con http/https de bajo nivel y no con fetch: solo así se pueden leer
 * los eventos de socket (lookup/connect/secureConnect) y sacar un desglose
 * real por fase en vez de un único RTT total.
 */

export const dynamic = "force-dynamic";

const TTL_MS = 5 * 60 * 1000;
const TIMEOUT_MS = 8000;

/**
 * Ventana real del uptime: 30 días de histórico en KV, no una cifra de
 * muestra. Los primeros días tras desplegar esto el % sale de lo poco que
 * haya — mejor eso que fingir treinta días que todavía no pasaron.
 */
const HISTORY_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;
// Tope duro además de la ventana temporal: si un día hay tráfico real de
// sobra, el valor de KV no crece sin límite.
const HISTORY_MAX_POINTS = 500;

export type PhaseTimings = { dns: number; tcp: number; tls: number; ttfb: number };

export type HistoryPoint = { at: string; latencyMs: number | null; state: ServiceStatus["state"] };

export type ServiceStatus = {
  slug: string;
  title: string;
  url: string;
  /** "asleep": su hosting la apaga sin visitas y todavía está arrancando. */
  state: "up" | "down" | "unknown" | "asleep";
  httpStatus: number | null;
  latencyMs: number | null;
  /** Desglose real por fase de esta comprobación. Null si no llegó a responder. */
  phases: PhaseTimings | null;
  /**
   * % de comprobaciones en "up" dentro de la ventana de 30 días guardada en
   * KV. Null si todavía no hay ni una muestra persistida — nunca un 100%
   * de partida sin datos detrás.
   */
  uptimePct: number | null;
  /**
   * Muestras reales de comprobaciones anteriores, más antigua primero — no
   * hay una cadencia fija (solo se añade una al expirar la caché de 5 min,
   * y solo si alguien visita entonces), así que el hueco real entre la
   * primera y la última es el dato honesto, no "últimos 2 minutos" fijo.
   */
  history: HistoryPoint[];
};

type Payload = {
  checkedAt: string;
  services: ServiceStatus[];
};

let cache: { at: number; payload: Payload } | null = null;

type Check = Omit<ServiceStatus, "history" | "uptimePct">;

function check(slug: string, title: string, url: string, seDuerme = false): Promise<Check> {
  return new Promise((resolve) => {
    let target: URL;
    try {
      target = new URL(url);
    } catch {
      resolve({ slug, title, url, state: "down", httpStatus: null, latencyMs: null, phases: null });
      return;
    }

    const requestFn = target.protocol === "https:" ? httpsRequest : httpRequest;
    const t0 = Date.now();
    let dnsAt: number | null = null;
    let tcpAt: number | null = null;
    let tlsAt: number | null = null;
    let settled = false;

    const finish = (result: Check) => {
      if (settled) return;
      settled = true;
      clearTimeout(limite);
      resolve(result);
    };
    const caido = () =>
      finish({ slug, title, url, state: "down", httpStatus: null, latencyMs: null, phases: null });

    // Con reloj propio y no con el `timeout` de node:http: en Workers, si el
    // otro lado no contesta o corta, `req` no siempre avisa con un error. La
    // promesa se quedaba colgada y un proyecto caído tumbaba el panel entero.
    const limite = setTimeout(() => {
      // La que se duerme no contesta hasta que arranca, y esta misma petición la despierta.
      // Un error de verdad (DNS, TLS, un 500) sigue contando como caída.
      if (seDuerme) {
        finish({ slug, title, url, state: "asleep", httpStatus: null, latencyMs: null, phases: null });
      } else caido();
      req.destroy();
    }, TIMEOUT_MS);

    const req = requestFn(
      target,
      {
        method: "GET",
        // Sin keep-alive: cada comprobación abre una conexión nueva, para
        // que dns/tcp/tls sean la fase real y no un socket reutilizado a 0.
        agent: false,
        headers: { "user-agent": "pablo-redondo.dev status check" },
      },
      (res) => {
        const ttfbAt = Date.now();
        const connectDoneAt = tlsAt ?? tcpAt ?? t0;
        // Con la cabecera basta. NetPulse contesta enseguida, pero mientras su
        // API despierta la página tarda más que el timeout en acabar, y
        // esperarla lo daba por caído.
        finish({
          slug,
          title,
          url,
          state: (res.statusCode ?? 0) < 400 ? "up" : "down",
          httpStatus: res.statusCode ?? null,
          latencyMs: ttfbAt - t0,
          phases: {
            dns: Math.max(0, (dnsAt ?? t0) - t0),
            tcp: Math.max(0, (tcpAt ?? dnsAt ?? t0) - (dnsAt ?? t0)),
            tls: Math.max(0, (tlsAt ?? tcpAt ?? t0) - (tcpAt ?? t0)),
            ttfb: Math.max(0, ttfbAt - connectDoneAt),
          },
        });
        // Cortar a medias puede avisar con un error que aquí ya no importa.
        res.on("error", () => {});
        res.destroy();
      },
    );

    req.on("socket", (socket) => {
      socket.on("lookup", () => {
        dnsAt = Date.now();
      });
      socket.on("connect", () => {
        tcpAt = Date.now();
      });
      socket.on("secureConnect", () => {
        tlsAt = Date.now();
      });
    });

    // DNS, TLS o red: no llegó a responder.
    req.on("error", caido);
    req.on("close", caido);

    req.end();
  });
}

/**
 * Todo en una sola clave. Con una por proyecto cada ronda costaba
 * una escritura por cada uno, y el plan gratuito de KV corta a las mil al día.
 */
const KV_KEY = "estado";

/** El histórico de antes de juntarlo todo: solo se lee hasta que exista `KV_KEY`. */
async function historicoAntiguo(kv: KVNamespace): Promise<Map<string, HistoryPoint[]>> {
  const pares = projects.map(async (p) => {
    const puntos = await kv.get<HistoryPoint[]>(`history:${p.slug}`, "json");
    return [p.slug, puntos ?? []] as const;
  });
  return new Map(await Promise.all(pares));
}

/** Descarta lo que ya salió de la ventana de 30 días y aplica el tope duro. */
function trimHistory(points: HistoryPoint[], now: number): HistoryPoint[] {
  const cutoff = now - HISTORY_WINDOW_MS;
  const dentroDeVentana = points.filter((p) => new Date(p.at).getTime() >= cutoff);
  return dentroDeVentana.slice(-HISTORY_MAX_POINTS);
}

function uptimePct(points: HistoryPoint[]): number | null {
  // "unknown" y "asleep" no cuentan ni a favor ni en contra: no dicen si el
  // servicio funciona.
  const medibles = points.filter((p) => p.state === "up" || p.state === "down");
  if (medibles.length === 0) return null;
  const arriba = medibles.filter((p) => p.state === "up").length;
  return (arriba / medibles.length) * 100;
}

export async function GET() {
  if (cache && Date.now() - cache.at < TTL_MS) {
    return Response.json(cache.payload);
  }

  // Sin el binding (por ejemplo en un entorno que no lo expone) el panel
  // sigue funcionando: solo se queda sin histórico ni uptime, nunca roto.
  let kv: KVNamespace | null = null;
  try {
    const { env } = await getCloudflareContext({ async: true });
    kv = env.STATUS_HISTORY ?? null;
  } catch {
    kv = null;
  }

  const targets = projects.filter((p) => p.demoUrl);

  // Vale la ronda de otra copia del Worker, salvo que sea de una versión de la
  // web con otros proyectos.
  let guardado: Payload | null = null;
  let previo = new Map<string, HistoryPoint[]>();
  try {
    guardado = (await kv?.get<Payload>(KV_KEY, "json")) ?? null;
    if (guardado) previo = new Map(guardado.services.map((s) => [s.slug, s.history]));
    else if (kv) previo = await historicoAntiguo(kv);
  } catch {
    // Sin haber podido leer el histórico no se escribe: lo borraría.
    kv = null;
  }

  if (guardado) {
    const at = new Date(guardado.checkedAt).getTime();
    const mismos =
      guardado.services.map((s) => s.url).join() === targets.map((p) => p.demoUrl).join();
    if (mismos && Date.now() - at < TTL_MS) {
      cache = { at, payload: guardado };
      return Response.json(guardado);
    }
  }

  // En paralelo: el timeout de uno no puede arrastrar a los demás.
  const checked = await Promise.all(
    targets.map((p) => check(p.slug, p.title, p.demoUrl as string, p.seDuerme)),
  );
  const checkedAt = new Date().toISOString();
  const now = Date.now();

  const services: ServiceStatus[] = checked.map((result) => {
    const updated = trimHistory(
      [
        ...(previo.get(result.slug) ?? []),
        { at: checkedAt, latencyMs: result.latencyMs, state: result.state },
      ],
      now,
    );
    return { ...result, history: updated, uptimePct: uptimePct(updated) };
  });

  const payload: Payload = { checkedAt, services };
  cache = { at: now, payload };

  try {
    await kv?.put(KV_KEY, JSON.stringify(payload));
  } catch {
    // Persistir el histórico es un extra, no el propio check: si KV
    // falla, la respuesta sigue siendo válida con lo que ya había.
  }

  return Response.json(payload);
}
