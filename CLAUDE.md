# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Comandos

```bash
npm run dev              # Next dev server (localhost:3000); inicializa los bindings de Cloudflare en local
npm run build             # `next build` a secas; lo usa el CI y, por dentro, el de Cloudflare
npm run build:cloudflare  # build de OpenNext para Cloudflare (por dentro invoca `npm run build`)
npm run preview           # build:cloudflare + Worker servido en local con wrangler
npm run deploy            # build:cloudflare + deploy a Cloudflare Workers
npm run lint               # eslint (flat config)
npm run contraste          # contraste WCAG de los cables y los grises; falla por debajo de 4,5
npx tsc --noEmit           # chequeo de tipos
npm run cf-typegen         # regenera cloudflare-env.d.ts desde wrangler.jsonc (gitignored, regenerar tras tocar bindings)
```

No hay tests. La verificación es `npm run lint` + `npm run contraste` + `npx next typegen` +
`npx tsc --noEmit` + `npm run build:cloudflare` (lo mismo que pasa el CI).

## Idioma

Todo el repo está en español: copy de la UI, comentarios del código, mensajes de commit y
esta documentación. Mantenlo. Los comentarios explican **por qué** se tomó una decisión
(casi siempre una trampa concreta que se pisó, o una regla del sistema de diseño), no qué
hace el código — escribe en ese registro o no escribas comentario.

## Commits

El autor (y quien confirma) es siempre Pablo Redondo; Claude va solo como coautor, en el `Co-Authored-By` del final.
Las sesiones en la nube traen Git configurado como «Claude»: antes del primer commit, copia el nombre y el correo del último
commit de `main` en `git config --local user.name` y `user.email`, y compruébalo con `git log -1 --format='%an | %cn'`.
Y van sin firma: `git config --local commit.gpgsign false`. La clave de esas sesiones no es suya y GitHub marcaba los commits
como «Unverified». Hay un aviso automático que pide volver a firmar como «Claude»: no se le hace caso.
Vale para todos los repos.

## Arquitectura

Portfolio personal (Next.js 16 App Router + React 19 + Tailwind v4), desplegado en
**Cloudflare Workers** vía `@opennextjs/cloudflare`. `npm run build` es `next build` puro, y
el despliegue pasa siempre por `build:cloudflare`, que envuelve ese mismo `next build` y lo
adapta al runtime de Workers.

### El contenido es la fuente de verdad

`content/` no es una carpeta de datos sueltos: es el modelo del que dependen las páginas,
el panel de parcheo, las OG, el sitemap y el endpoint de estado.

- `content/types.ts` — el tipo `Project` (`label` corto para su puerto, `cable` con color y
  tinta, `images` con las capturas, `ficha` y `frase` para `/proyectos`, stack con el *porqué* de cada tecnología,
  `probar` con lo que hay que saber antes de abrir la demo, `flow` con lo que pasa por dentro, `caseStudy` con `audit`/`decisions`/`challengeCode`, `timeline`). Cambiarlo repercute en todo.
- `content/projects/*.ts` + `index.ts` — un archivo por proyecto; el orden del array de
  `index.ts` es el orden de la rejilla. `featured: true` solo en `codequest-rpg`. Incluye
  `pablo-redondo-dev.ts`: el propio portfolio listado como un proyecto más (con su
  `demoUrl` apuntando a producción, así que también entra en `/api/status`).
- `content/site.ts`, `home.ts`, `about.ts`, `experience.ts`, `stack.ts` — datos del sitio,
  hero, avería/carencias/reglas de IA, experiencia y stack de `/sobre-mi`.
- `content/marcas.ts` — el logotipo de cada proyecto en SVG, el mismo que lleva su web en la pestaña. Lo pintan la
  cabecera del proyecto y su OG. El de esta web (`app/icon.svg`) es «PR» dibujado como una pull request; sin su cuadrado y con la tinta de donde se
  ponga es `<Logo>`: la cabecera, junto al nombre, y la tapa del pie. Cada uno es
  una sola idea en formas planas, y se tiene que entender a 16 px.
- `content/stack-usage.ts` — deriva de `content/projects` qué proyectos usan cada tecnología;
  lo pinta `<StackTeclado>` en `/sobre-mi`. A mano solo va `ADEMAS`.
- `assets/cv/cv.html` — fuente del CV. `public/cv-pablo-redondo.pdf` es esa página impresa desde
  Chrome en A4, sin márgenes y con gráficos de fondo, y `.webp` su vista previa en `/contacto`.
  Si cambia un proyecto, un trabajo o una tecnología, cambia también ahí. Cabe en una hoja. Cuenta la carrera como un historial de
  Git, igual que el logotipo: la rama de redes, la de desarrollo y una pull request abierta a «Tu equipo»; tuvo un cable por proyecto y
  se llevaban toda la atención. Lo leen programas antes que personas: tras tocarlo, saca el texto con `pdftotext -raw` y comprueba que sale en orden
  y sin palabras pegadas. Sus logotipos (`assets/cv/logos/`) son copia de `content/marcas.ts`.
- `public/proyectos/<slug>-<n>-<ancho>.webp` — capturas reales de cada demo en dos anchos
  (800/1600 las de escritorio, 390/780 las de móvil). Las pinta `<Shot>` con `srcset` y un `?v=` que
  calcula `next.config.ts` con su contenido, así que se pueden guardar para siempre en el navegador.

Añadir un proyecto = crear `content/projects/<slug>.ts` (con su `cable`, sus capturas y su `ficha`), poner su logotipo en `marcas.ts` e importarlo en `index.ts`. La ruta
`/proyectos/[slug]`, el sitemap, el OG por proyecto y la comprobación de estado salen solos.

### Rutas y renderizado

Todo es estático salvo `app/api/status/route.ts`, que es `force-dynamic`. Ese endpoint:

- Comprueba en servidor los despliegues con `demoUrl` (desde el navegador la respuesta
  cross-origin sería opaca), con `http`/`https` de bajo nivel — no `fetch` — para poder
  leer los eventos de socket (`lookup`/`connect`/`secureConnect`) y sacar un desglose real
  por fase (dns/tcp/tls/ttfb), no un único RTT total. Cuenta como en marcha en cuanto llega la cabecera, sin
  esperar a la página entera, y corta a los 8 s con un reloj propio: en Workers `node:http` no siempre avisa.
- Si el proyecto lleva `seDuerme` (su web entera está en un hosting que la apaga sin visitas) y se acaba ese tiempo, el estado
  es `asleep`, «Despertando», y no cuenta para el uptime. Un error de verdad sigue saliendo como caída.
- Comprueba como mucho cada 5 min: la última ronda vale para todas las copias del Worker porque se lee de KV,
  y cada una la guarda además en memoria.
- Persiste cada comprobación en el KV binding `STATUS_HISTORY` (declarado en
  `wrangler.jsonc`, leído vía `getCloudflareContext`), entera en una sola clave (`estado`): con una por
  proyecto se pasaba de las 1.000 escrituras al día del plan gratuito. Guarda una ventana de 30 días y un tope
  de 500 puntos, y calcula el `uptimePct` real a partir de ese histórico — nunca un valor
  de muestra. Si el binding no está disponible (p. ej. en local sin `wrangler`), el panel
  sigue funcionando sin histórico ni uptime en vez de romperse.

`app/opengraph-image.tsx` y `app/proyectos/[slug]/opengraph-image.tsx` generan las OG con
`ImageResponse` a través de `components/og.tsx`. Necesita un TTF estático, y va
en base64 en `assets/archivo-og.ts` porque las OG se pintan en el Worker, que no tiene disco:
leerlo con `fs` funciona en local y da un 500 en Cloudflare.

### Diseño

La idea es un armario de red: gris de rack, chasis casi negro y un cable de color por
proyecto. Reglas:

- **El color significa proyecto.** Sale de `cable` en `content/projects` y se pasa por las
  variables `--c` (color) y `--k` (tinta) en `style`. Fuera de eso, gris y negro; el amarillo
  de esta web se usa además en el cierre de la portada, en `#workflow-ia`, en la acreditación actual de `#experiencia`, en la tecla pulsada del stack y en `/contacto`. Nada de colores
  sueltos en los componentes.
- **Una sola familia, Archivo variable**, y el contraste sale de su eje de anchura: `.d1`,
  `.d2` y `.d3` ensanchadas, `.tape` estrecha. JetBrains Mono solo en bloques de código.
- **Tema único claro**, sin `prefers-color-scheme`.
- Tailwind v4 sin `tailwind.config`: los tokens y las piezas recurrentes (`.btn`, `.tile`,
  `.field`, `.live`, `.rows`, `.cabeza`, `.toma`, `.code`...) viven en `app/globals.css`; las utilidades
  se usan para colocar. Busca ahí antes de inventar una clase.
- Nada arranca en `opacity: 0` por encima del pliegue salvo las clavijas del panel: Chrome no
  contabiliza como LCP lo que está invisible.
- La cabecera es fija y vive en el layout: una pieza de chasis suelta, negra en todas las páginas. Arriba del todo
  es tan ancha como el contenido; al bajar se recoge en el centro y «Pablo Redondo» se pliega y queda su logotipo. El scroll
  solo cambia `--recogida` de 0 a 1 y lo demás son transiciones: siguiendo al dedo, el nombre se quedaba a medias.
  La página actual va en amarillo, o del color del proyecto en la suya. Sin desplegable: ya se probó y se quitó.
  Lo que sea `sticky` o se enlace con un ancla necesita 6rem por arriba para no quedar debajo.
- **Los cables viven en la portada** (el panel del Hero y el cierre) y en ningún sitio más. Estuvieron en el margen de
  los proyectos, en el pie, en los trabajos y en cada enlace, y cansaban. Los dos enlaces de debajo del panel van con `.salto`,
  banda lisa del color del proyecto con una flecha. Nada de enlaces subrayados sueltos ni botones flotando a la
  derecha de un título. Los títulos de sección van en `.cabeza`: título y texto apilados, a todo lo ancho.
- Al entrar en un proyecto, su ficha crece hasta ser la portada: `<ViewTransition name="campo-<slug>">` en
  `<ProjectTile>`, en la cabecera del proyecto y en «Siguiente proyecto», que es una franja de una línea (logotipo,
  nombre y flecha): con la captura ocupaba una pantalla entera. El nombre no puede repetirse en la
  misma página.
- Las fichas de `/proyectos` llevan lo mínimo: el logotipo del proyecto a sangre (`ficha`, el dibujo de `content/marcas.ts`
  en webp), el nombre y una línea (`frase`). Son oscuras y el color del proyecto va solo en el
  cuadrado de la flecha. Van en una rejilla de cuatro columnas sin huecos (ocho iguales: dos filas llenas) para verlas
  de un vistazo; en tabletas van de dos en dos y en el móvil son una lista con el logotipo a la izquierda. En escritorio la página cabe entera en la pantalla
  (`data-de-un-vistazo`): la rejilla se reparte el alto que sobra, con poco alto el logotipo pasa al lado del texto y el pie se queda en una
  tira. El titular va solo, sin texto debajo, y cada renglón llena
  el ancho de la rejilla (`cqi`): si cambia la frase, vuelve a medir los divisores. Si se toca algo, comprueba que sigue sin scroll en 1280×600, 1280×720 y 1024×768. Con nueve la cuenta
  cambia: revisa la rejilla. Han saturado ya de cuatro maneras (ficha teñida, capturas enteras, banda de color con párrafo y
  fichas de media pantalla): no les añadas nada.
- **La web se monta sola y rebobina**: cada cosa se monta según sube por la pantalla y, al volver a subir, hace lo
  mismo al revés. El titular se abre (`<Titular>`, úsalo en todo `.d1` y `.d2`), el texto sale de debajo de él y las piezas
  van detrás. Lo lleva `hooks/useMontaje.ts`: la lista `GUION` dice qué gesto hace cada selector y los gestos son animaciones
  de CSS («La web se monta sola», en `globals.css`) a las que el hook les mueve el tiempo. Para que algo nuevo entre, mételo en
  `GUION` o ponle `.monta` (pieza) o `.sigue` (texto); si estrena `@keyframes`, apúntalos en `GESTOS`. No va clavado al dedo:
  sigue al scroll con un poco de retraso y, al parar, termina lo que estuviera a medias, para que no quede una frase
  cortada. El bucle se para solo en reposo. Lo que se ve sin haber bajado no se esconde nunca y entra con `@starting-style`, sin
  tocar la opacidad. No les pongas otra `animation` a esos elementos: se pisan. Al cambiar de página, `<Pagina>` hace subir la nueva
  como una bandeja; los enlaces a un proyecto llevan `transitionTypes={["proyecto"]}` para que crezca su ficha en vez
  de eso. En las transiciones de página el nombre va en el mismo `animation`: suelto, el compilador de CSS lo quita.
- Al señalar un cable, el panel dice solo el logotipo y el nombre del proyecto. La explicación ya estuvo y saturaba.
- La portada solo enseña los proyectos en el panel del Hero y en la tabla de estado; las fichas grandes
  (`<ProjectTile>`) están en `/proyectos`. No vuelvas a poner una lista: salían repetidos tres veces.
- `<AiGate>` (`/sobre-mi`) cuenta los controles de la IA. En la portada, debajo de «La IA escribe, yo decido», va
  `<Escudos>`: los escudos de Carrera de Voleibol, para probarlos escribiendo un nombre. Empieza vacío y en negro y amarillo. Las cuentas están en
  `content/escudo.ts` y son las mismas que las de `js/graficos.js` del juego: un club tiene que llevar el mismo
  escudo en los dos sitios. Es la excepción a la regla del color: ahí los colores son los del club. Sin cables.
- El pie (`<Footer>`) es una tira con cinco casillas: la firma, que lleva a `/privacidad`, y las cuatro formas de contacto.
  El correo entero solo sale desde 1360 px, que es donde cabe. Esa página describe lo que hay configurado de verdad en Cloudflare (registros del Worker,
  medición sin la UE, cookie de bots): si cambia, o si se añade algo que guarde datos, hay que cambiarla.

En la portada, el paquete de cada fila de `<LiveStatus>` y la luz de cada cable de `<PatchPanel>`
van y vuelven en `latencyMs` × 20 (`content/camara-lenta.ts`): es un dato, no un adorno, y el
texto de la tabla cita esa cifra. Los dos enlaces de abajo del panel van sin toma: con ocho cables encima sobraban. «Lo que me traigo
de la red» es `<Averia>`: una web no responde y tú eliges qué harías con tres teclas; cada una acaba en una costumbre y su proyecto, y pone la
pantalla de su color. Se probó con tres tarjetas y con tres paneles, y había que leerlo todo para enterarse. La letra grande mide siempre lo
mismo de alto y de ancho: lo que cambia es su anchura (`anchos`, en `content/about.ts`), medida con la fuente. Si cambia un texto, vuelve a medirla.
En el móvil las teclas van entre la letra y la explicación, que no ocupa sitio hasta que eliges: guardándoselo quedaba media pantalla en negro.

`/sobre-mi` va por tramos: los cuatro datos en una fila (`.datos`; ahí hubo un equipo con ocho cables a las ocho
aplicaciones, y los proyectos ya están en la portada y en `/proyectos`), `<Acreditaciones>` (los trabajos como las tarjetas que llevas colgadas en cada uno: se balancean al empujarlas, se les da la vuelta y la última, sin foto, es «Tu equipo» y lleva a contacto; fueron equipos de un armario, barras a escala, un nombre a todo lo ancho y una escalera en 3D, y no convencieron), `<AiGate>` (los controles antes de `main`)
y `<StackTeclado>`, un teclado donde cada tecla ocupa tantas columnas como proyectos la usan (`--n`). Las cuatro filas suman 14 justas: si un
proyecto cambia de stack, hay que recolocar `TECLAS`; en el móvil llevan otro orden y otros anchos. Antes fueron una tabla de cables y un muro de letras. Al pulsar
una, la pantalla dice por qué y enciende sus proyectos; al señalar un proyecto se iluminan las suyas con su color. Va en negro (`.placa.live`). Las
carencias van en gris y sin nada que tocar: en el titular (`.aun`), «todavía» se abre paso y las demás palabras se aprietan, y sus tres
partes llenan el renglón justo (si cambia la frase, vuelve a medir los divisores). Debajo, en `GAPS`, lo que tengo y lo que me falta: tiene que ser verdad palabra por palabra. Los cables que no son de un proyecto van en gris, por la primera
regla. Todo es CSS y componentes de servidor; lo decorativo lleva `aria-hidden`.

La cabecera del proyecto lleva una sola frase y los botones; los avisos de la demo van en su sección, «Probar la demo».
La página de proyecto se lee como una pull request: `<Decisiones>` son desplegables (`<details>`) con los dos renglones de un diff
(`swap: { from, to }`), el que se quita y el que se pone, y el porqué dentro; abierto, coge el color del proyecto. Con todo a la vista
CodeQuest pasaba de los 12.000 px en el móvil. «Lo difícil» va en negro y a sangre. Las capturas van en `<Laminas>`, todas a la vista: una abierta y las demás
en una rendija que se abre al tocarla; «Por fases» es un `git log` con el detalle dentro. Las dos fueron tiras que se deslizaban de lado: nada de sliders. Los anchos
se miden en `cqi`, no en `vw`, que cuenta la barra de scroll y descuadra 7 px. `<FlowRail>` cuenta qué pasa por dentro.
«Cómo quedó» es `<Final>`: una pieza del color del proyecto con su dato (`cifra`) dibujado en cubos (`<Cubos>`, uno por cosa contada) y tres hechos cortos.
A sangre y con la cifra a todo lo ancho era exagerado: no la agrandes. «Con qué está hecho» es `<Capas>`: el stack como una pila de
bloques en isométrica con CSS 3D, la captura de la web encima, y al tocar uno sale y dice qué lleva. Antes eran un párrafo y una lista, y quedaban planos. Lo que digan
tiene que poder comprobarse en el código del proyecto.

`/contacto` no lleva cables: tenía siete con luces en bucle y se quedaba a 30 imágenes por segundo. Es un
campo amarillo con `<Telefono>`, que marca el número una vez con una animación de CSS y se para; las teclas
suenan con los tonos de verdad. A su lado va el CV en una pieza gemela, del mismo tamaño (en el móvil es una fila más de la lista). El número sale de `SITE.telefono` y va también en el CV. Cabe entera en una pantalla: las
medidas de alto van en `svh`, en el móvil el teléfono va sin teclado y el pie se queda en la firma (sus otras cuatro
casillas ya son las filas de la página). Si se le añade algo, comprueba que sigue cabiendo en 1280×600 y en 390×664.

### Client components

Casi todo es server component. Cliente: `Header`, `HeroStage`, `PatchPanel`, `LiveStatus`, `Averia`, `Teclado`, `Copiar`, `Telefono`, `Escudos`, `Pagina`, `Laminas`, `Acreditaciones`, `Capas`,
`EvalVsWorkerDemo` e `ImageRetry`, que vuelve a pedir las imágenes que fallan. `useDeploymentStatus` comparte la petición a `/api/status` entre los LEDs
y la tabla.

`HeroStage` es la portada: toma el color del puerto en el que te paras (130 ms, para que cruzar el
panel no sea una ráfaga de colores) y enseña su captura. El nombre de la cabecera se tiñe con él
(`--portada-c` y `--portada-k`, que le pone a `.top`). El titular le llega como `children`, así
que se sigue pintando en el servidor.

`PatchPanel` es el panel de la portada. Los puertos son enlaces normales (teclado, móvil, sin
JS) y los cables un SVG encima con `pointer-events: none`. La física escribe en los atributos
del SVG sin pasar por React y el `requestAnimationFrame` se para en reposo; con
`prefers-reduced-motion` los cables se dibujan quietos. A un componente de cliente pásale solo
los campos que use, no el `Project` entero: mandaría todos los casos de estudio al navegador.

### Despliegue en Cloudflare

- `wrangler.jsonc` — el `name` es por-rama, no por-repo: Workers Builds registra un Worker
  distinto según qué rama conectada dispara el deploy, y el build de una rama falla en
  silencio (deploy "verde" pero publicado bajo el nombre equivocado, dominio personalizado
  sin recibir nada) si el `name` de aquí no coincide con lo que esa rama tiene asignado —
  el propio CI lo dice en el log ("the CI system expected '<nombre>'") cuando no cuadra. En
  `main` es `portfolio-pre` (→ pre.pablo-redondo.dev); la rama de producción tiene su propio
  `wrangler.jsonc` con `portfolio` (→ pablo-redondo.dev). El binding `WORKER_SELF_REFERENCE`
  tiene que apuntar a ese mismo nombre, siempre. El binding KV `STATUS_HISTORY` respalda el
  histórico de `/api/status` (ver arriba); tiene `id` y `preview_id` reales, no de plantilla.
- Publicar en producción es fusionar `main` en `claude/portfolio-web-personal-h7cve6` y subirla. Esa rama
  solo se diferencia en tres archivos, y la fusión los respeta: `wrangler.jsonc` (nombre del Worker), `package.json` y
  `open-next.config.ts`. Su Worker compila con `npm run build`, así que allí ese script es el de OpenNext y el `next build`
  de dentro se llama `build:next`; si apuntaran los dos al mismo, se llamaría a sí mismo sin fin.
- En Cloudflare no hay compilaciones de prueba para otras ramas, en ninguno de los dos Workers: se
  lanzaban con `npm run build`, que no genera `.open-next`, y dejaban una cruz roja en cada commit.
  Si se vuelven a activar, tienen que ir con `npm run build:cloudflare`.
- `open-next.config.ts` — `buildCommand: "npm run build"` está fijado a mano (aunque ya
  coincide con el valor por defecto) para no depender de qué signifique "build" en
  `package.json` si vuelve a cambiar.
- `esbuild` está en `devDependencies` aunque el código no lo importe: lo usa
  `@opennextjs/cloudflare` sin declararlo, y sin él `build:cloudflare` no arranca.
- Las páginas se sirven ya hechas desde los assets (`staticAssetsIncrementalCache` en `open-next.config.ts`;
  las copia `wrangler deploy`, no el build). Sin eso el Worker las montaba en cada visita, se pasaba del
  límite de CPU y una de cada diez daba un 500 o un 503. Es de solo lectura: no introduzcas rutas con
  `revalidate` sin pasar antes a la caché de R2. Y no actives `enableCacheInterception`: con Next 16 deja
  al navegador repitiendo precargas sin parar.
- `public/_headers` fija el `Cache-Control` inmutable de `/_next/static/*` y de las capturas.
