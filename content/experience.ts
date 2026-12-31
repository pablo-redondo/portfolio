export type Job = {
  role: string;
  company: string;
  dates: string;
  detail: string;
  /** Año y mes, para dibujarlo a escala. Sin `hasta`, sigue. */
  desde: readonly [number, number];
  hasta?: readonly [number, number];
  desarrollo?: true;
};

/** Tal como constan en el CV, del más reciente al más antiguo. */
export const EXPERIENCE: Job[] = [
  {
    role: "Técnico de redes y soporte",
    company: "EDNON",
    dates: "Mar. 2024 a hoy",
    detail:
      "Soporte y monitorización de una red corporativa 24×7: datos, voz, WiFi y seguridad. Resuelvo incidencias de primer nivel y llevo tickets, informes y copias de seguridad.",
    desde: [2024, 3],
  },
  {
    role: "Desarrollador web, en prácticas",
    company: "Indra",
    dates: "Oct. a dic. 2023",
    detail:
      "Endpoints REST sobre una arquitectura de microservicios, mantenimiento de la interfaz en React y refactorización de servicios, dentro del flujo de revisión del equipo.",
    desde: [2023, 10],
    hasta: [2023, 12],
    desarrollo: true,
  },
  {
    role: "Técnico de redes y soporte",
    company: "EDNON",
    dates: "Ago. 2022 a sept. 2023",
    detail: "Las mismas funciones que en mi puesto actual.",
    desde: [2022, 8],
    hasta: [2023, 9],
  },
  {
    role: "Técnico y administrador de sistemas",
    company: "Doezos Consultoría IT",
    dates: "2019 a 2020",
    detail:
      "Webs de clientes en PrestaShop y WordPress. También llevaba el hosting, los dominios y los servidores.",
    // El CV solo da los años: van enteros.
    desde: [2019, 1],
    hasta: [2020, 12],
  },
  {
    role: "Técnico de redes y sistemas, en prácticas",
    company: "Tecnologías Plexus",
    dates: "Abr. a dic. 2018",
    detail: "Redes con equipos MikroTik (RouterOS y WinBox) y sistemas Linux y Windows.",
    desde: [2018, 4],
    hasta: [2018, 12],
  },
];
