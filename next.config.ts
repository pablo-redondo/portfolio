import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * Huella de todas las capturas. Va en su dirección (`?v=`) para poder
 * guardarlas para siempre en el navegador: sin ella hay que preguntar por
 * cada una en cada visita, y si la copia guardada está dañada el servidor
 * contesta «no ha cambiado» y se queda rota.
 *
 * Se calcula aquí y no en el componente porque el Worker no tiene disco.
 */
function huellaDeCapturas() {
  const dir = "public/proyectos";
  const hash = createHash("sha256");
  for (const f of readdirSync(dir).sort()) hash.update(f).update(readFileSync(`${dir}/${f}`));
  return hash.digest("hex").slice(0, 8);
}

const nextConfig: NextConfig = {
  env: { VERSION_CAPTURAS: huellaDeCapturas() },
};

export default nextConfig;

// Solo para `next dev`: expone en local los bindings de Cloudflare
// (assets, imágenes) que en producción pone el propio Worker. No afecta
// al build ni al deploy.
import("@opennextjs/cloudflare").then((m) => m.initOpenNextCloudflareForDev());
