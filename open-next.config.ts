// Configuración del adaptador de OpenNext para Cloudflare Workers.
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

const config = {
	...defineCloudflareConfig({
		// Sin esto el Worker volvía a montar cada página en cada visita, aunque
		// ya saliera hecha del build: se pasaba del límite de CPU de Cloudflare y
		// una de cada diez visitas acababa en un 500 o un 503. Es de solo lectura;
		// si algún día hay una ruta con `revalidate`, hace falta la de R2.
		// ver https://opennext.js.org/cloudflare/caching
		incrementalCache: staticAssetsIncrementalCache,
		// `enableCacheInterception` no: contesta mal a las precargas por segmentos
		// de Next 16 y el navegador las repite sin parar.
	}),
	// Coincide con el valor por defecto, pero va escrito a mano: si "build"
	// pasara a llamar a OpenNext en package.json, esto sería una recursión.
	buildCommand: "npm run build",
};

export default config;
