# pablo-redondo.dev

Mi portfolio. La idea es un armario de red: cada proyecto es un cable de un color, y los
puertos de la portada llevan a cada uno.

**Web:** [pablo-redondo.dev](https://pablo-redondo.dev) ·
**Versión en pruebas:** [pre.pablo-redondo.dev](https://pre.pablo-redondo.dev)

## Lo que tiene por dentro

- **Panel de estado real.** Comprueba si cada demo responde y cuánto tarda en DNS, TCP,
  TLS y primera respuesta. La disponibilidad sale del histórico guardado en Cloudflare KV,
  no de un número de muestra. Está en [`app/api/status`](./app/api/status/route.ts).
- **Los cables se pueden mover.** Son un SVG con física propia que se para en reposo. Los
  puertos son enlaces normales, así que funcionan con teclado y sin JavaScript.
- **El contenido va aparte.** Cada proyecto es un archivo con tipos en
  [`content/projects`](./content/projects). Su página, su imagen para compartir, el sitemap
  y la comprobación de estado salen solos.
- **Accesible.** Contraste comprobado en cada push, y sin animaciones si tienes activado
  «reducir movimiento».

## Con qué está hecho

Next.js 16 (App Router), React 19, TypeScript y Tailwind CSS v4, en Cloudflare Workers con
OpenNext. GitHub Actions pasa lint, contraste, tipos y build.

## Cómo lo hice

Dirigiendo a una IA, Claude, que por eso figura como coautor en los commits.

- **Lo que decidí yo.** Tirar el diseño anterior, que parecía una terminal, y sacar el nuevo
  de mi trabajo: un armario de red. También que cada proyecto tuviera su color, que la web
  funcionara sin los cables y sin JavaScript, y que el panel de estado enseñara lo que
  responde cada demo, aunque sea un error.
- **Lo que hizo la IA.** Proponer soluciones y escribir la mayor parte del código.
- **Cómo lo comprobé.** Reviso cada cambio: si no entiendo por qué está una línea, no se sube.
  En cada push, GitHub Actions pasa lint, contraste, tipos y build, y los cambios se ven en
  la versión en pruebas antes de publicarse. No hay tests automáticos.

## En local

```bash
npm install
npm run dev        # http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm run lint` | ESLint |
| `npm run contraste` | Contraste de los colores según WCAG |
| `npm run build` | Build de Next.js |
| `npm run preview` | El Worker de Cloudflare en local |

## Estructura

```
app/          páginas y API de estado
components/   piezas de la interfaz
content/      proyectos, experiencia y textos, con tipos
assets/cv/    el CV, que se imprime a PDF desde HTML
```
