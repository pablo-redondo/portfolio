import type { Project } from "@/content/types";

export const codequestRpg: Project = {
  slug: "codequest-rpg",
  title: "CodeQuest RPG",
  label: "CodeQuest",
  cable: { color: "#6a3df5", ink: "#ffffff" },
  tagline:
    "Un RPG de navegador en el que se combate programando. Escribes JavaScript en un editor y tu solución se ejecuta en un Web Worker aislado.",
  status: "live",
  featured: true,
  tags: ["Educación", "Juegos"],
  repos: [{ label: "Repositorio", url: "https://github.com/pablo-redondo/codequest-rpg" }],
  demoUrl: "https://codequest.pablo-redondo.dev",
  frase: "Un RPG en el que se combate programando.",
  ficha: {
    base: "/proyectos/codequest-rpg-ficha",
    alt: "Logotipo de CodeQuest: un cubo con una pieza arrancada, que forman una Q",
    widths: [800, 1600],
    width: 1600,
    height: 1000,
  },
  images: [
    {
      base: "/proyectos/codequest-rpg-1",
      alt: "Mapa de CodeQuest RPG: seis zonas isométricas en franjas de color, del amanecer a la noche",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/codequest-rpg-2",
      alt: "Combate de CodeQuest RPG: el golem, con tres trozos menos, se burla del código que ha devuelto un daño negativo",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/codequest-rpg-4",
      alt: "Duelo de CodeQuest RPG: la copia del golem tiene un fallo y hay que dar con los valores que la delatan",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
    {
      base: "/proyectos/codequest-rpg-3",
      alt: "Portada de CodeQuest RPG con el logotipo hecho de bloques isométricos",
      widths: [800, 1600],
      width: 1600,
      height: 1000,
    },
  ],
  flow: {
    title: "Qué pasa al ejecutar tu código",
    steps: [
      {
        name: "Editor",
        where: "CodeMirror 6",
        detail: "Escribes la solución al reto.",
      },
      {
        name: "Hilo principal",
        where: "codeRunner.ts",
        detail: "Manda el código y pone el reloj a dos segundos.",
      },
      {
        name: "Web Worker",
        where: "sandbox.worker.ts",
        detail: "Pasa los casos de prueba en otro hilo, sin acceso a la página.",
      },
      {
        name: "Combate",
        where: "Zustand",
        detail: "Cada caso superado le arranca un trozo al enemigo.",
      },
    ],
  },
  stack: [
    {
      name: "React 19",
      category: "frontend",
      why: "El juego monta y desmonta pantallas todo el rato (del mapa al reto y vuelta), y React lo lleva bien.",
    },
    {
      name: "TypeScript (strict)",
      category: "tooling",
      why: "Vine de JavaScript sin tipos y migré archivo por archivo. El modo strict detecta bugs de estado que antes solo aparecían jugando.",
    },
    {
      name: "Vite",
      category: "tooling",
      why: "Arranca y recarga al instante. Se agradece cuando reconstruyes un proyecto paso a paso.",
    },
    {
      name: "Zustand + persist",
      category: "frontend",
      why: "Un único store dividido por dominios (jugador, reto, sesión, hechizos, enemigos y ajustes), con menos código que Redux. persist(partialize) guarda tu progreso, pero no el reto que tengas a medias.",
    },
    {
      name: "CodeMirror 6",
      category: "frontend",
      why: "Un editor con resaltado de sintaxis. Si el combate es escribir código, un <textarea> se quedaba corto.",
    },
    {
      name: "Vitest",
      category: "tooling",
      why: "Prueba la lógica (store, sandbox, codeRunner y duelos) sin levantar un Worker ni simular timers.",
    },
    {
      name: "Playwright",
      category: "tooling",
      why: "Un solo e2e que juega de verdad: completa dos zonas, gana un duelo y comprueba que el progreso sigue ahí al recargar. Es el único test que abre un navegador, y es a propósito.",
    },
    {
      name: "GitHub Actions",
      category: "tooling",
      why: "Pasa typecheck, lint, Vitest y Playwright en cada push. Para un proyecto personal es gratis.",
    },
    {
      name: "Cloudflare Workers",
      category: "infra",
      why: "Sirve el juego como archivos estáticos. Todo pasa en el navegador, así que no hace falta más.",
    },
  ],
  caseStudy: {
    problem:
      "Era una prueba de concepto que había quedado a medias: un trivial de opción múltiple con temática de RPG, sin guardado, sin tipos y sin tests. Lo retomé, miré qué merecía la pena y lo reconstruí por fases, con el juego funcionando al final de cada una.",
    audit: {
      keep: ["La ambientación", "El mapa de zonas"],
      cut: [
        "La mecánica de trivia de opción múltiple",
        "El estado disperso entre componentes",
        "Los archivos sin tipar ni testear",
      ],
    },
    decisions: [
      {
        title: "key={challenge.id} en vez de useEffect para resetear el editor",
        swap: { from: "useEffect", to: "key={challenge.id}" },
        detail:
          "La primera versión usaba un useEffect que llamaba a setCode y setStatus cuando cambiaba challenge.id. eslint-plugin-react-hooks lo marcó, con razón: un setState síncrono dentro de un efecto provoca renders en cascada. Con <ChallengeRunner key={challenge.id} />, React crea una instancia nueva en cada reto y el estado empieza limpio sin que yo sincronice nada.",
        code: {
          file: "src/components/challenge/ChallengeScreen.tsx",
          before:
            "useEffect(() => {\n  setCode(challenge.starterCode);\n  setStatus('idle');\n  setOutput(null);\n}, [challenge.id]);",
          after: "<ChallengeRunner key={challenge.id} zone={zone} challenge={challenge} />",
        },
      },
      {
        title: "Migrar a TypeScript poco a poco",
        swap: { from: "Reescribir de golpe", to: "Archivo por archivo" },
        detail:
          "Pasé los .js y .jsx a .ts y .tsx archivo por archivo, comprobando cada vez que compilaba y que se podía jugar. Con una reescritura de golpe, si algo se rompe a mitad no sabes dónde.",
      },
      {
        title: "Cargar CodeMirror solo cuando hace falta",
        swap: { from: "Cargarlo al entrar", to: "React.lazy()" },
        detail:
          "CodeMirror es, con diferencia, la dependencia más pesada del proyecto, y ni el título ni el mapa la usan. Al cargar ChallengeScreen con React.lazy() y Suspense, el bundle inicial bajó de 734 kB a 216 kB (de 241,96 kB a 68,77 kB con gzip): un 70 % menos de JavaScript al entrar. Hoy, con los gráficos del rediseño dentro, son 244 kB.",
        code: {
          file: "src/App.tsx",
          before: "import { ChallengeScreen } from './components/challenge/ChallengeScreen';",
          after:
            "const ChallengeScreen = lazy(() =>\n  import('./components/challenge/ChallengeScreen').then((module) => ({\n    default: module.ChallengeScreen,\n  })),\n);\n// ...\n<Suspense fallback={<ChallengeScreenFallback />}>\n  <ChallengeScreen />\n</Suspense>",
        },
      },
      {
        title: "Dibujar el mundo con código",
        swap: { from: "Imágenes", to: "Bloques en SVG" },
        detail:
          "Los escenarios, las 15 criaturas y el logotipo son cajas 3D que un motor isométrico propio convierte en polígonos SVG. No hay ni una imagen. Como cada criatura está hecha de bloques, se puede romper por partes: cada caso de prueba que superas le arranca un trozo.",
      },
      {
        title: "Buscar el fallo también es programar",
        swap: { from: "Repetir el reto", to: "Romper una copia" },
        detail:
          "Al vencer a un enemigo puedes batirte en duelo con él. Saca una versión de tu hechizo con un bug que los casos de prueba no detectan, y ganas si encuentras unos valores con los que falle. Para saber quién tiene razón se compara con el código con el que ganaste, así que el juego no lleva las soluciones dentro.",
      },
    ],
    challenge:
      "El jugador puede escribir lo que quiera, incluido un bucle infinito. Con eval() o new Function() ese bucle corre en el hilo principal y congela la página sin remedio. Un Web Worker es otro hilo, sin acceso al DOM ni memoria compartida, y se puede matar desde fuera. El detalle importante es quién lleva el reloj: un worker atascado en un bucle no puede cancelarse a sí mismo, así que el timeout y el worker.terminate() están en lib/codeRunner.ts, en el hilo principal.",
    challengeCode: {
      file: "src/lib/codeRunner.ts",
      code: `// Extracto de runChallenge()
const finish = (result: ChallengeResult) => {
  if (settled) return;
  settled = true;
  clearTimeout(timer);
  worker.terminate();
  resolve(result);
};

const timer = setTimeout(() => {
  finish({ outcome: 'timeout', cases: [], durationMs: Date.now() - startedAt });
}, timeoutMs);`,
    },
    result:
      "El juego tiene 15 retos repartidos en 6 zonas, una por concepto: variables, condicionales, bucles, arrays, funciones y recursión. En el rediseño descubrí que uno no se podía completar: sus argumentos son funciones, y una función no se puede enviar a un Web Worker. Ahora viaja como texto y se reconstruye dentro del worker. Lo último que he añadido son los duelos, enemigos que se burlan de lo que devuelve tu código, un premio por encadenar victorias y pistas que se compran con oro. Cada push pasa typecheck, lint, Vitest y el e2e de Playwright. Todo ocurre en el navegador, sin backend ni cuentas, y el progreso se guarda en localStorage. Eso tiene límites, y el README los cuenta: los testCase.hidden, por ejemplo, no son seguridad, solo quitan las ganas de hacer trampas.",
    stat: { label: "retos de código", value: "15" },
  },
  // Los dos números salen tal cual de decisions[2] ("Code-splitting de
  // CodeMirror"): aquí solo se extraen para poder pintarlos como dato.
  metric: {
    label: "bundle inicial",
    before: { value: "734 kB", note: "antes" },
    after: { value: "216 kB", note: "después" },
    note: "−70 % de JS en la carga inicial · code-splitting de CodeMirror",
  },
  timeline: [
    {
      order: 1,
      label: "Auditoría",
      summary: "Qué se salvaba de un trivial abandonado.",
      detail:
        "El punto de partida era un trivial con temática de RPG, sin guardado, sin tipos y sin tests. Me quedé con la ambientación y el mapa de zonas. La mecánica de trivial la tiré entera.",
      commitRange: "e9b911f–9a103c6",
    },
    {
      order: 2,
      label: "Refactor",
      summary: "Estado en Zustand, guardado de partida y paso a TypeScript.",
      detail:
        "El estado estaba repartido entre componentes y lo junté en un único store por dominios, con persist(partialize). A la vez fui pasando JavaScript a TypeScript, archivo por archivo y con el juego funcionando en cada paso.",
      commitRange: "2d810d8",
    },
    {
      order: 3,
      label: "Core loop",
      summary: "El trivial deja paso a retos de código que se ejecutan en un Web Worker.",
      detail:
        "Entra CodeMirror como editor y el código se ejecuta en un Worker con el timeout controlado desde el hilo principal. Encima va un sistema de maestría y hechizos que cambia de verdad cómo se juega.",
      commitRange: "01b8f2d–76d6603",
    },
    {
      order: 4,
      label: "Contenido",
      summary: "De 4 a 15 retos, hasta cubrir las 6 zonas.",
      detail:
        "Lo amplié en dos tandas: primero 7 retos en 3 zonas y luego 4 más. Así los 6 conceptos tienen retos propios y se pueden conseguir los hechizos sin repetir zona.",
      commitRange: "17fb41b, 99c2ecb",
    },
    {
      order: 5,
      label: "CI/CD",
      summary: "Typecheck, lint, Vitest y Playwright en cada push, y despliegue documentado.",
      detail:
        "GitHub Actions pasa la suite completa en cada push. El despliegue empezó dentro de ese mismo pipeline; hoy lo hace Cloudflare, que publica cada push a main.",
      commitRange: "9ef5487–f2d5c9e",
    },
    {
      order: 6,
      label: "Pixel-art",
      summary: "Primer rediseño: estética retro, en 5 pasos.",
      detail:
        "Primero la paleta y la tipografía, después la vida por segmentos, las animaciones con steps(), el sonido con Web Audio API y el efecto CRT. Al final de cada paso el juego se podía jugar entero.",
      commitRange: "7998db1–95fb652",
    },
    {
      order: 7,
      label: "Isométrico",
      summary: "Segundo rediseño: un día en seis franjas, del amanecer a la noche.",
      detail:
        "Fuera el pixel-art y el efecto CRT. Cada zona es una hora del día con su propio escenario, el mapa cabe entero en cualquier pantalla y los enemigos se rompen a trozos. El e2e comprueba en 7 tamaños de pantalla que las 6 zonas se ven sin hacer scroll.",
      commitRange: "4223924",
    },
    {
      order: 8,
      label: "Duelos",
      summary: "Los enemigos contestan, y vencerlos ya no es el final.",
      detail:
        "Cada enemigo replica según lo que devuelve tu código, y eso ya es una pista. Una vez vencido se puede repetir contra una copia con un bug escondido. También entran las rachas, las pistas de pago y un bestiario.",
      commitRange: "3a47fbd",
    },
  ],
};
