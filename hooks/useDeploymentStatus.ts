"use client";

import { useEffect, useState } from "react";
import type { ServiceStatus } from "@/app/api/status/route";

export type DeploymentStatusState = "loading" | "ready" | "error";

type Payload = { services: ServiceStatus[]; checkedAt: string };

/** Igual que la caché del servidor: repetir antes no traería nada nuevo. */
const POLL_MS = 5 * 60 * 1000;

// En la home lo usan a la vez los LEDs del panel y la banda de estado. Sin
// compartir la petición, cada carga lanzaría dos rondas idénticas.
let enVuelo: Promise<Payload> | null = null;

function pedirEstado(): Promise<Payload> {
  enVuelo ??= fetch("/api/status")
    .then((res) => {
      if (!res.ok) throw new Error(String(res.status));
      return res.json() as Promise<Payload>;
    })
    .finally(() => {
      window.setTimeout(() => {
        enVuelo = null;
      }, 1000);
    });
  return enVuelo;
}

/** Con `activo` a false espera: quien está al final de la página no lo necesita al cargar. */
export function useDeploymentStatus(activo = true) {
  const [state, setState] = useState<DeploymentStatusState>("loading");
  const [services, setServices] = useState<ServiceStatus[]>([]);

  useEffect(() => {
    if (!activo) return;
    let cancelled = false;
    let timer = 0;

    const load = () => {
      pedirEstado()
        .then((data) => {
          if (cancelled) return;
          setServices(data.services);
          setState("ready");
        })
        .catch(() => {
          // La comprobación es información extra, no contenido: si falla,
          // la página no debe enseñar un error.
          if (!cancelled) setState("error");
        })
        .finally(() => {
          if (!cancelled) timer = window.setTimeout(load, POLL_MS);
        });
    };
    load();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [activo]);

  return { state, services };
}
