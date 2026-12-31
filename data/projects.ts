import type { Project } from "@/types";

const projectMedia: Record<string, Pick<Project, "logo" | "gallery">> = {
  "MedAgenda": {
    logo: { src: "/images/projects/medagenda-logo.svg", alt: { en: "MedAgenda logo", es: "Logo de MedAgenda" } },
    gallery: [
      { src: "/images/projects/medagenda-patient-demo.jpg", alt: { en: "Patient dashboard · actual local app, demo data", es: "Panel del paciente · sistema local real, datos ficticios" } },
      { src: "/images/projects/medagenda-directory-demo.jpg", alt: { en: "Doctor directory · demo data", es: "Directorio de médicos · datos ficticios" } },
      { src: "/images/projects/medagenda-booking-demo.jpg", alt: { en: "Appointment confirmation · local demo", es: "Confirmación de cita · demo local" } },
      { src: "/images/projects/medagenda-admin-demo.jpg", alt: { en: "Administration dashboard · demo data", es: "Panel de administración · datos ficticios" } }
    ]
  },
  "PyroGravity": {
    logo: { src: "/images/projects/pyrogravity-logo.png", alt: { en: "PyroGravity logo", es: "Logo de PyroGravity" } },
    gallery: [
      { src: "/images/projects/pyrogravity-assistant.jpg", alt: { en: "Scientific assistant interface", es: "Interfaz del asistente científico" } },
      { src: "/images/projects/pyrogravity.jpg", alt: { en: "FLEX experiment visualization", es: "Visualización del experimento FLEX" } }
    ]
  },
  "Artemis Banking Pro": {
    logo: { src: "/images/projects/artemis-logo.svg", alt: { en: "Artemis Banking Pro mark", es: "Marca de Artemis Banking Pro" } },
    gallery: [
      { src: "/images/projects/artemis-cashier-dashboard-demo.png", alt: { en: "Cashier dashboard · synthetic local test of proposed fix", es: "Panel del cajero · prueba local con datos ficticios y corrección propuesta" } },
      { src: "/images/projects/artemis-cashier-history-demo.png", alt: { en: "Operation history · synthetic local test", es: "Historial de operaciones · prueba local con datos ficticios" } },
      { src: "/images/projects/artemis-landing.jpg", alt: { en: "Live academic banking homepage", es: "Página principal de la banca académica publicada" } }
    ]
  },
  "ETLVentas": { logo: { src: "/images/projects/etl-logo.png", alt: { en: "ETLVentas dashboard icon", es: "Icono del dashboard ETLVentas" } }, gallery: [
    { src: "/images/projects/etl-transform-overview.jpg", alt: { en: "Analytics dashboard · synthetic CSV/API transformation results", es: "Dashboard analítico · resultados sintéticos de transformación CSV/API" } },
    { src: "/images/projects/etl-transform-breakdown.jpg", alt: { en: "Sales breakdown · synthetic demo data", es: "Desglose de ventas · datos ficticios de demostración" } },
    { src: "/images/projects/etl-architecture.png", alt: { en: "Data warehouse architecture from documentation", es: "Arquitectura del data warehouse, documentación original" } },
    { src: "/images/projects/etl-flow.png", alt: { en: "ETL processing flow from documentation", es: "Flujo ETL, documentación original" } }
  ] },
  "Méridas": { logo: { src: "/images/projects/meridas-icon.svg", alt: { en: "Original Méridas mark", es: "Marca original de Méridas" } }, gallery: [
    { src: "/images/projects/meridas-local-preview.png", alt: { en: "Actual local dashboard — synthetic session and documents", es: "Panel local real — sesión y documentos ficticios" } },
    { src: "/images/projects/meridas-local-home.png", alt: { en: "Actual local product homepage — illustrative example", es: "Página local real del producto — ejemplo ilustrativo" } }
  ] },
  "SmartFlow — QA Case Study": { logo: { src: "/images/projects/smartflow-logo.svg", alt: { en: "Original SmartFlow application mark", es: "Marca original de SmartFlow" } }, gallery: [
    { src: "/images/projects/smartflow-local-preview.png", alt: { en: "Actual student dashboard — isolated synthetic QA fixture", es: "Panel real del estudiante — datos ficticios de QA en entorno aislado" } }
  ] },
  "Proxmox Homelab": { gallery: [
    { src: "/images/projects/proxmox-homepage-current.png", alt: { en: "Actual Homepage service catalog · Forgejo monitoring reported HTTP 500 at capture", es: "Catálogo real de servicios en Homepage · el monitor de Forgejo informó HTTP 500 al capturar" } },
    { src: "/images/projects/proxmox-datacenter.png", alt: { en: "Actual Proxmox datacenter with three running virtual machines", es: "Datacenter Proxmox real con tres máquinas virtuales activas" } },
    { src: "/images/projects/proxmox-homelab.svg", alt: { en: "High-level architecture diagram (not a screenshot)", es: "Diagrama de arquitectura general (no es una captura)" } }
  ] },
  "ImportCost Pro": { logo: { src: "/images/projects/importcost-brand-mark.webp", alt: { en: "ImportCost Pro brand mark", es: "Marca de ImportCost Pro" } }, gallery: [
    { src: "/images/projects/importcost-personal-live.png", alt: { en: "Published personal import calculator · direct shipping and courier options", es: "Calculadora personal publicada · opciones de envío directo y courier" } },
    { src: "/images/projects/importcost-order-demo.png", alt: { en: "Import order with products and expenses · synthetic local test", es: "Orden con productos y gastos · prueba local con datos ficticios" } },
    { src: "/images/projects/importcost-landed-cost-demo.png", alt: { en: "Landed cost calculation · synthetic test of proposed fix", es: "Cálculo de costo en destino · prueba ficticia de corrección propuesta" } },
    { src: "/images/projects/importcost-invoice-demo.png", alt: { en: "Calculated invoice view · fictional order", es: "Vista de factura calculada · orden ficticia" } }
  ] },
  "Aeris Flights": {
    logo: { src: "/images/projects/aeris-logo.png", alt: { en: "Aeris application icon", es: "Icono de la aplicación Aeris" } },
    gallery: [
      { src: "/images/projects/aeris-flight-search-legacy.jpg", alt: { en: "Flight search · local demo data", es: "Búsqueda de vuelos · datos de demostración local" } },
      { src: "/images/projects/aeris-flight-board-legacy.jpg", alt: { en: "Flight board · local demo data", es: "Tablero de vuelos · datos de demostración local" } },
      { src: "/images/projects/aeris-home-legacy.jpg", alt: { en: "Application homepage · local demo", es: "Página principal · demo local" } }
    ]
  },
  "LinkUp Pro": {
    logo: { src: "/images/projects/linkup-interface-mark.png", alt: { en: "Original brand mark captured from the LinkUp Pro interface", es: "Marca original capturada de la interfaz de LinkUp Pro" } },
    gallery: [
      { src: "/images/projects/linkup-feed-demo.jpg", alt: { en: "Authenticated feed — actual local app, synthetic portfolio data", es: "Feed autenticado — sistema local real, datos ficticios" } },
      { src: "/images/projects/linkup-friends-demo.jpg", alt: { en: "Friendship and friends’ posts — local read-only demo", es: "Amistades y publicaciones — demostración local de solo lectura" } },
      { src: "/images/projects/linkup-battleship-demo.jpg", alt: { en: "Battleship match history — synthetic fixture", es: "Historial de partidas de Battleship — ejemplo sintético" } },
      { src: "/images/projects/linkup-login-demo.jpg", alt: { en: "Portfolio guest access — actual local sign-in screen", es: "Acceso de invitado — pantalla real de inicio de sesión local" } }
    ]
  },
  "Real Estate App": {
    logo: { src: "/images/projects/realestate-logo.png", alt: { en: "RealEstate application mark", es: "Icono de RealEstate" } },
    gallery: [
      { src: "/images/projects/realestate-public-home.png", alt: { en: "Public Railway demo • fictional listings", es: "Demo pública en Railway • anuncios ficticios" } },
      { src: "/images/projects/realestate-catalog-full.jpg", alt: { en: "Property catalogue · local demo listings", es: "Catálogo de propiedades · datos ficticios locales" } },
      { src: "/images/projects/realestate-home.jpg", alt: { en: "Actual Razor application homepage · local demo", es: "Página principal real de la aplicación Razor · demo local" } }
    ]
  }
};
const projectEntries: Project[] = [
{
  "name": "IT Support Toolkit",
  "type": {
    "en": "IT Operations / Desktop Workstation",
    "es": "Operaciones IT / Aplicación de escritorio"
  },
  "status": {
    "en": "Local application • private repository",
    "es": "Aplicación local • repositorio privado"
  },
  "description": {
    "en": "A local-first desktop operations console that combines network diagnostics, Windows system and security inventory, guided troubleshooting, and a searchable learning academy.",
    "es": "Consola de operaciones de escritorio local que reúne diagnóstico de red, inventario de sistema y seguridad de Windows, resolución guiada de problemas y una academia consultable."
  },
  "impact": {
    "en": "Typed, allowlisted diagnostics, explicit safety boundaries, redacted local reports, and documented workflows. Browser preview built and 13 frontend tests passed.",
    "es": "Diagnósticos tipados y permitidos, límites de seguridad explícitos, reportes locales anonimizados y flujos documentados. Vista web compilada y 13 pruebas frontend superadas."
  },
  "role": {
    "en": "Architecture · desktop tooling · QA",
    "es": "Arquitectura · herramientas de escritorio · QA"
  },
  "tags": [
    "IT Operations",
    "Endpoint diagnostics",
    "Tauri",
    "React"
  ],
  "stack": [
    "Rust",
    "Tauri",
    "React",
    "TypeScript",
    "SQLite"
  ],
  "accent": "cyan",
  "logo": {
    "src": "/images/projects/toolkit-logo.png",
    "alt": {
      "en": "IT Support Toolkit application icon",
      "es": "Icono de IT Support Toolkit"
    }
  },
  "gallery": [
    {
      "src": "/images/projects/toolkit-tools.png",
      "alt": {
        "en": "Actual browser preview • local SHA-256 with synthetic input",
        "es": "Vista web real • SHA-256 local con datos ficticios"
      }
    },
    {
      "src": "/images/projects/toolkit-academy.png",
      "alt": {
        "en": "Actual browser preview • troubleshooting academy",
        "es": "Vista web real • academia de diagnóstico"
      }
    }
  ]
},
{
  "name": "Monte Carlo Simulation",
  "type": {
    "en": "High-performance Computing / Simulation",
    "es": "Cómputo de alto rendimiento / Simulación"
  },
  "status": {
    "en": "Academic project • benchmark verified",
    "es": "Proyecto académico • benchmark verificado"
  },
  "description": {
    "en": "C++17 implementation of a synthetic stochastic SIR grid, comparing sequential execution with OpenMP row decomposition, shared deterministic random draws and parallel reductions over one million cells for 365 days.",
    "es": "Implementación C++17 de una grilla SIR estocástica sintética, comparando ejecución secuencial con descomposición por filas OpenMP, sorteos deterministas compartidos y reducciones paralelas de un millón de celdas durante 365 días."
  },
  "impact": {
    "en": "Measured 3.91× speed-up with eight OpenMP threads against one-thread OpenMP (median 0.1765 s vs 0.6898 s). Daily CSVs match exactly; nine validation scenarios rerun successfully.",
    "es": "Aceleración medida de 3,91× con ocho hilos OpenMP respecto a un hilo OpenMP (medianas 0,1765 s frente a 0,6898 s). CSV diarios idénticos; nueve escenarios de validación superados de nuevo."
  },
  "role": {
    "en": "Parallel algorithm · experiment design · validation",
    "es": "Algoritmo paralelo · diseño experimental · validación"
  },
  "tags": [
    "Monte Carlo",
    "OpenMP",
    "SIR",
    "Performance"
  ],
  "stack": [
    "C++17",
    "OpenMP",
    "Python",
    "GNU Make"
  ],
  "accent": "violet",
  "gallery": [
    {
      "src": "/images/projects/montecarlo-speedup.png",
      "alt": {
        "en": "Original measured strong-scaling chart • synthetic 1M-cell SIR workload",
        "es": "Gráfica original de escalado fuerte medido • SIR sintético de un millón de celdas"
      }
    }
  ]
},
{
  "name": "SmartFlow — QA Case Study",
  "type": {
    "en": "Software Quality / Team project",
    "es": "Calidad de software / Proyecto de equipo"
  },
  "status": {
    "en": "Academic QA case study",
    "es": "Caso de estudio académico de QA"
  },
  "description": {
    "en": "Quality assurance contribution to a team-built student services and appointment application. The work covered authentication, role-based access, frontend-to-API integration, and representative service workflows.",
    "es": "Contribución de aseguramiento de calidad a una aplicación de equipo para trámites y citas estudiantiles. El trabajo abarcó autenticación, acceso por roles, integración frontend–API y flujos representativos de servicio."
  },
  "impact": {
    "en": "Designed and executed synthetic test scenarios for concurrent booking, availability, rescheduling and cancellation, document validation and notifications. Recorded evidence and follow-up checks without exposing team records.",
    "es": "Diseñó y ejecutó escenarios de prueba sintéticos de concurrencia en reservas, disponibilidad, reprogramación y cancelación, validación documental y notificaciones. Documentó evidencias y verificaciones de seguimiento sin exponer datos del equipo."
  },
  "role": {
    "en": "QA Engineer · test design · API / E2E verification",
    "es": "QA Engineer · diseño de pruebas · verificación API / E2E"
  },
  "tags": [
    "Quality Assurance",
    "API testing",
    "RBAC",
    "Concurrency"
  ],
  "stack": [
    "API testing",
    "E2E flows",
    "Test plans",
    "Jira"
  ],
  "accent": "magenta",
  "evidenceNote": {
    "en": "Team evidence kept private",
    "es": "Evidencias del equipo reservadas"
  }
},
{
  "name": "Data Structures Lab",
  "type": {
    "en": "Computer Science / Fundamental Algorithms",
    "es": "Ciencias de la computación / Algoritmos fundamentales"
  },
  "status": {
    "en": "Portfolio lab • unit-tested",
    "es": "Laboratorio de portafolio • pruebas unitarias"
  },
  "description": {
    "en": "A new educational Python CLI showcasing ten implementations: linked lists, a stack, queue, trie, min-heap, AVL tree, graph, LRU cache, Bloom filter and merge sort. Includes interactive examples and a verification runner.",
    "es": "Nuevo CLI educativo en Python con diez implementaciones: listas enlazadas, pila, cola, trie, montículo mínimo, árbol AVL, grafo, caché LRU, filtro Bloom y merge sort. Incluye ejemplos interactivos y ejecución de verificaciones."
  },
  "impact": {
    "en": "Eleven unittest methods covering 22 supplied cases passed; synthetic CLI output documents behavior rather than implying a deployed service.",
    "es": "Once métodos unittest que abarcan 22 casos proporcionados superados; las salidas sintéticas del CLI documentan el comportamiento sin presentarlo como servicio desplegado."
  },
  "role": {
    "en": "Implementation · algorithm verification · documentation",
    "es": "Implementación · verificación de algoritmos · documentación"
  },
  "tags": [
    "Data Structures",
    "Algorithms",
    "Python",
    "Testing"
  ],
  "stack": [
    "Python",
    "unittest",
    "CLI"
  ],
  "accent": "cyan",
  "gallery": [
    {
      "src": "/images/projects/datastructures-menu.png",
      "alt": {
        "en": "Actual CLI menu • local educational lab",
        "es": "Menú CLI real • laboratorio educativo local"
      }
    },
    {
      "src": "/images/projects/datastructures-verification.png",
      "alt": {
        "en": "Verification results • local synthetic examples",
        "es": "Resultados de verificación • ejemplos ficticios locales"
      }
    },
    {
      "src": "/images/projects/datastructures-graph.png",
      "alt": {
        "en": "Graph demonstration • local synthetic example",
        "es": "Demostración de grafo • ejemplo ficticio local"
      }
    }
  ],
  "github": "https://github.com/Johanvasquezdev/DataStructures-Lab"
},

  {
    name: "Armelis",
    type: { en: "Cybersecurity / Application Security Intelligence", es: "Ciberseguridad / Inteligencia de seguridad de aplicaciones" },
    status: { en: "Open source · Windows release", es: "Código abierto · versión para Windows" },
    description: {
      en: "An open-source application security platform that organizes Trivy findings into hypothesized attack paths and prioritized remediation workflows, with a desktop app, web console and CLI.",
      es: "Una plataforma de seguridad de aplicaciones de código abierto que organiza hallazgos de Trivy en hipótesis de rutas de ataque y flujos de remediación priorizados, con app de escritorio, consola web y CLI."
    },
    impact: {
      en: "Helps security and development teams inspect candidate exposure paths and prioritize fixes. Additional scanner adapters are planned.",
      es: "Ayuda a equipos de seguridad y desarrollo a inspeccionar posibles rutas de exposición y priorizar correcciones. Se planifican adaptadores para otros escáneres."
    },
    role: { en: "Architecture and implementation", es: "Arquitectura e implementación" },
    tags: ["AppSec", "Attack Paths", "DevSecOps", "FOSS"],
    stack: ["TypeScript", "Next.js", "Tauri", "Trivy"],
    accent: "cyan",
    logo: { src: "/images/projects/armelis-logo.png", alt: { en: "Armelis logo", es: "Logo de Armelis" } },
    gallery: [
      { src: "/images/projects/armelis-landing-live.png", alt: { en: "Published Armelis landing page · illustrative attack path", es: "Página de Armelis publicada · ruta de ataque ilustrativa" } },
      { src: "/images/projects/armelis-desktop-demo.png", alt: { en: "Armelis desktop · example attack path", es: "Armelis escritorio · ruta de ataque de ejemplo" } },
      { src: "/images/projects/armelis-console-demo.png", alt: { en: "Web console · Trivy fixture, hypothesized paths", es: "Consola web · ejemplo Trivy, rutas hipotéticas" } }
    ],
    github: "https://github.com/Johanvasquezdev/Armelis",
    demo: "https://armelis-web.vercel.app/",
    download: "https://github.com/Johanvasquezdev/Armelis/releases/tag/v0.1.4"
  },
  {
    name: "PyroGravity",
    type: { en: "Scientific Computing / AI & Data", es: "Computación científica / IA y datos" },
    status: { en: "NASA Space Apps Challenge", es: "NASA Space Apps Challenge" },
    description: {
      en: "An interactive research platform for exploring combustion in microgravity, built around 21 experimental data tables from 19 NASA investigations.",
      es: "Una plataforma interactiva de investigación para explorar la combustión en microgravedad, basada en 21 tablas experimentales de 19 investigaciones de la NASA."
    },
    impact: {
      en: "Team project connecting scientific analysis with evidence retrieval and source citations for traceable answers.",
      es: "Proyecto en equipo que conecta el análisis científico con la recuperación de evidencia y las citas de fuentes para obtener respuestas trazables."
    },
    role: { en: "My contribution: AI / RAG, evidence retrieval and citations", es: "Mi contribución: IA / RAG, recuperación de evidencia y citas" },
    tags: ["Scientific Data", "AI / RAG", "Python", "AWS"],
    stack: ["Python", "FastAPI", "React", "RAG", "AWS"],
    accent: "magenta",
    github: "https://github.com/Johanvasquezdev/Pyrogravity",
    demo: "https://d1spxqlrdcakje.cloudfront.net/"
  },
  {
    name: "Proxmox Homelab",
    type: { en: "Infrastructure / Platform Engineering", es: "Infraestructura / Ingeniería de plataformas" },
    status: { en: "Personal lab", es: "Laboratorio personal" },
    description: {
      en: "A self-hosted infrastructure lab built on Proxmox VE with Linux virtual machines, Docker services, dedicated network storage and a centralized Homepage dashboard.",
      es: "Un laboratorio de infraestructura autogestionada sobre Proxmox VE con máquinas virtuales Linux, servicios Docker, almacenamiento dedicado en red y un panel centralizado Homepage."
    },
    impact: {
      en: "Hands-on practice in deployment, monitoring and private remote access. The service catalog brings together Nextcloud, Vaultwarden, Pi-hole, n8n, Open WebUI, Hermes Agent, Actual Budget and ntfy; Forgejo is under availability troubleshooting.",
      es: "Experiencia práctica en despliegue, monitoreo y acceso remoto privado. El catálogo reúne Nextcloud, Vaultwarden, Pi-hole, n8n, Open WebUI, Hermes Agent, Actual Budget y ntfy; Forgejo está en diagnóstico de disponibilidad."
    },
    role: { en: "Infrastructure design, virtualization, deployment and operations", es: "Diseño de infraestructura, virtualización, despliegue y operaciones" },
    tags: ["Proxmox VE", "Docker", "Linux", "Networking", "NFS"],
    stack: ["Proxmox VE", "Docker", "Linux", "NFS", "Uptime Kuma", "Tailscale", "Homepage"],
    accent: "cyan",
  },
  {
    name: "Artemis Banking Pro",
    type: {
      en: "FinTech / Banking Product",
      es: "FinTech / Producto bancario"
    },
    status: { en: "Banking platform", es: "Plataforma bancaria" },
    description: {
      en: "A banking product project focused on clearer account workflows, financial operations, and a polished digital banking experience.",
      es: "Un proyecto bancario enfocado en flujos claros de cuentas, operaciones financieras y una experiencia digital pulida."
    },
    impact: {
      en: "Frames everyday financial actions as a focused product experience with room for secure, maintainable system design.",
      es: "Presenta las acciones financieras diarias como una experiencia enfocada, con espacio para un sistema seguro y mantenible."
    },
    role: { en: "My contribution: cashier portal and banking transaction workflows", es: "Mi contribución: portal de cajero y flujos de operaciones bancarias" },
    tags: ["FinTech", "Banking", "Product Design"],
    stack: [".NET", "ASP.NET Core", "C#", "MVC"],
    accent: "magenta",
    github: "https://github.com/Johanvasquezdev/ArtemisBankingPro",
    demo: "https://artemisbankingpro.up.railway.app/"
  },
  {
    name: "Aeris Flights",
    type: {
      en: "Aviation / Flight Management Platform",
      es: "Aviacion / Plataforma de gestion de vuelos"
    },
    status: { en: "Featured Project", es: "Proyecto destacado" },
    description: {
      en: "A complete flight management platform with flight search, interactive seat selection, reservations, boarding passes, GPS tracking, and airline administration tools.",
      es: "Una plataforma completa de gestion de vuelos con busqueda, seleccion interactiva de asientos, reservas, pases de abordar, rastreo GPS y herramientas administrativas."
    },
    impact: {
      en: "Connects passenger booking flows with airline operations, a desktop admin client, live telemetry, and a production-ready Docker setup.",
      es: "Conecta los flujos de reserva con operaciones de aerolinea, un cliente administrativo de escritorio, telemetria y despliegue con Docker."
    },
    role: { en: "Full-stack architecture, flight workflows, deployment", es: "Arquitectura full-stack, flujos de vuelos, despliegue" },
    tags: ["Next.js", ".NET 8", "Clean Architecture", "Aviation"],
    stack: ["Next.js", "React 19", ".NET 8", "EF Core", "SQL Server", "Docker"],
    accent: "cyan",
    github: "https://github.com/Johanvasquezdev/Aeris-SIV"
  },
  {
    name: "ETLVentas",
    type: {
      en: "Data Engineering / Data Warehouse",
      es: "Ingenieria de datos / Data Warehouse"
    },
    status: { en: "Featured Project", es: "Proyecto destacado" },
    description: {
      en: "A .NET 9 ETL and data warehouse system that consolidates CSV, REST API, and relational database sources into a star-schema model ready for business intelligence.",
      es: "Un sistema ETL y data warehouse en .NET 9 que consolida fuentes CSV, APIs REST y bases relacionales en un modelo estrella listo para inteligencia de negocio."
    },
    impact: {
      en: "Turns multi-source sales data into traceable dimensions and facts for Power BI analysis and repeatable operational loading.",
      es: "Convierte datos de ventas de multiples fuentes en dimensiones y hechos trazables para analisis en Power BI y cargas operativas repetibles."
    },
    role: { en: "ETL architecture, data modeling, worker pipeline", es: "Arquitectura ETL, modelado de datos, pipeline worker" },
    tags: ["Data Engineering", ".NET 9", "SQL Server", "Power BI"],
    stack: [".NET 9", "EF Core", "SQL Server", "Worker Service", "Power BI"],
    accent: "violet",
    github: "https://github.com/Johanvasquezdev/ETLVentas-Warehouse"
  },
  {
    name: "MedAgenda",
    type: {
      en: "HealthTech / Medical Appointment Platform",
      es: "HealthTech / Plataforma de citas medicas"
    },
    status: { en: "Featured Project", es: "Proyecto destacado" },
    description: {
      en: "A healthcare scheduling platform shaped around patient-doctor coordination, appointment visibility, and clinic workflow structure.",
      es: "Una plataforma de citas medicas enfocada en coordinacion paciente-doctor, visibilidad de turnos y estructura para flujos de clinica."
    },
    impact: {
      en: "Turns scattered appointment handling into a clearer clinical workflow with role-aware product thinking.",
      es: "Convierte la gestion dispersa de citas en un flujo clinico mas claro con criterio por roles."
    },
    role: { en: "My contribution: patient portal and administration panel; team desktop doctor application", es: "Mi contribución: portal del paciente y panel administrativo; aplicación de escritorio médica en equipo" },
    tags: ["HealthTech", "Scheduling", "Full-Stack"],
    stack: ["Next.js", ".NET", "PostgreSQL", "API design"],
    accent: "cyan",
    github: "https://github.com/Johanvasquezdev/MedAgenda/tree/main",
    demo: "https://medagenda.me"
  },
  {
    name: "Méridas",
    type: {
      en: "AI / Internal Support Assistant",
      es: "IA / Asistente de soporte interno"
    },
    status: { en: "In Progress", es: "En progreso" },
    description: {
      en: "An AI support assistant for turning internal documentation into searchable, AI-assisted answers and support workflows.",
      es: "Un asistente de soporte para convertir documentacion interna en respuestas asistidas por IA y flujos de soporte consultables."
    },
    impact: {
      en: "Explores RAG, vector search, analytics, and backend architecture through a practical support automation product.",
      es: "Explora RAG, busqueda vectorial, analitica y arquitectura backend mediante un producto practico de automatizacion."
    },
    role: { en: "AI product, RAG workflow, backend system design", es: "Producto de IA, flujo RAG, diseño de sistema backend" },
    tags: ["AI", "RAG", "Support"],
    stack: ["Next.js", "NestJS", "PostgreSQL", "Pinecone", "Cohere"],
    accent: "violet",
    github: "https://github.com/Johanvasquezdev/Meridas-Assistant",
    demo: "https://meridas.johanvasquez.dev",
    demoLabel: { en: "Visit website", es: "Ver sitio web" }
  },
  {
    name: "ImportCost Pro",
    type: {
      en: "Business / Import Cost Calculator",
      es: "Negocios / Calculadora de costos de importacion"
    },
    status: { en: "Featured Project", es: "Proyecto destacado" },
    description: {
      en: "An import cost platform for personal shoppers and businesses, with product entry by link, image or manual data, direct shipping and courier comparisons, and structured business import workflows.",
      es: "Una plataforma de costos de importación para compradores personales y empresas, con entrada por enlace, imagen o datos manuales, comparación de envío directo y courier, y flujos de importación empresarial."
    },
    impact: {
      en: "Supports guided import estimates without inventing missing costs, along with structured orders and cost calculation for businesses.",
      es: "Facilita cotizaciones de importación guiadas sin inventar costos faltantes, junto con órdenes estructuradas y cálculos de costos para empresas."
    },
    role: { en: "Workflow design, calculation logic, full-stack implementation", es: "Diseno de flujo, logica de calculo, implementacion full-stack" },
    tags: ["Business Tool", "Finance", "Logistics"],
    stack: ["ASP.NET Core", "C#", "MVC", "Forms", "Validation"],
    accent: "magenta",
    github: "https://github.com/Johanvasquezdev/ImportCost-Pro",
    demo: "https://importcost.johanvasquez.dev/"
  },
  {
    name: "LinkUp Pro",
    type: { en: "Full-stack / Social Platform", es: "Full-stack / Plataforma social" },
    status: { en: "Academic team project · Local preview", es: "Proyecto académico en equipo · Vista local" },
    description: {
      en: "A social platform with user profiles, friend requests, feeds, comments, reactions and an integrated Battleship minigame. Built with Gregori Evangelista Jiménez and Ana Z. Santana using ASP.NET Core and Clean Architecture.",
      es: "Una plataforma social con perfiles, solicitudes de amistad, publicaciones, comentarios, reacciones y un minijuego integrado de Battleship. Desarrollada con Gregori Evangelista Jiménez y Ana Z. Santana usando ASP.NET Core y Clean Architecture."
    },
    impact: {
      en: "The local portfolio preview uses synthetic data and read-only guest access. The updated review build passes eight automated tests and a dependency audit; it is not publicly hosted.",
      es: "La vista local del portafolio usa datos ficticios y acceso de invitado de solo lectura. La versión de revisión actualizada supera ocho pruebas automatizadas y una auditoría de dependencias; no está alojada públicamente."
    },
    role: {
      en: "My contributions: feature implementation, Battleship game logic, friendship and feed privacy, validation, Docker deployment preparation.",
      es: "Mis contribuciones: implementación de funciones, lógica de Battleship, privacidad de amistades y publicaciones, validación y preparación del despliegue en Docker."
    },
    tags: ["Social Platform", "Clean Architecture", "Identity", "Battleship"],
    stack: [".NET 10", "C#", "ASP.NET Core MVC", "EF Core", "PostgreSQL", "Docker"],
    accent: "cyan",
    github: "https://github.com/Johanvasquezdev/LinkUpPro"
  },
{
  "name": "Real Estate App",
  "type": {
    "en": "Enterprise / Real Estate Management System",
    "es": "Empresarial / Sistema de Gestión Inmobiliaria"
  },
  "status": {
    "en": "Public portfolio demo • synthetic listings",
    "es": "Demo pública de portafolio • anuncios ficticios"
  },
  "description": {
    "en": "A real estate management system built with .NET 10 LTS and Clean Architecture, including property browsing and authenticated client, agent and administrator workflows.",
    "es": "Sistema de gestión inmobiliaria construido con .NET 10 LTS y Clean Architecture, con catálogo de propiedades y flujos autenticados para clientes, agentes y administradores."
  },
  "impact": {
    "en": "Separates domain, application and infrastructure layers across an MVC web app and REST API. The public Railway demo uses fictional listings and disables public registration.",
    "es": "Separa dominio, aplicación e infraestructura entre una aplicación web MVC y una API REST. La demo pública en Railway usa anuncios ficticios y deshabilita el registro público."
  },
  "role": {
    "en": "Backend architecture, domain modeling, auth",
    "es": "Arquitectura backend, modelado de dominio, autenticación"
  },
  "tags": [
    "Real Estate",
    ".NET 10",
    "Clean Architecture",
    "C#"
  ],
  "stack": [
    ".NET 10",
    "EF Core",
    "PostgreSQL",
    "Docker"
  ],
  "accent": "violet",
  "github": "https://github.com/Johanvasquezdev/RealStateApp",
  "demo": "https://realestate-portfolio-production-0a5178b9.up.railway.app"
}
];

export const featuredProjects: Project[] = projectEntries.map(project => ({ ...project, ...projectMedia[project.name] }));

export const labProjects: Project[] = [
  {
    name: "ETLVentas-Warehouse",
    type: { en: "Data Engineering / Data Warehouse", es: "Ingeniería de Datos / Data Warehouse" },
    description: {
      en: "An ETL pipeline and data warehouse architecture for sales data.",
      es: "Un pipeline ETL y arquitectura de data warehouse para datos de ventas."
    },
    tags: ["Data Engineering", "SQL Server", "ETL"],
    image: {
      src: "/images/etlventas.jpg",
      alt: { en: "ETLVentas preview", es: "Vista previa ETLVentas" }
    },
    accent: "magenta",
    github: "https://github.com/Johanvasquezdev/ETLVentas-Warehouse"
  },
  {
    name: "HoshiDex",
    type: { en: "Web App / Directory", es: "Web App / Directorio" },
    description: {
      en: "A digital pokedex or directory application showcasing modern frontend data fetching and UI organization.",
      es: "Una pokedex digital o aplicación de directorio que muestra la obtención moderna de datos en frontend y organización de UI."
    },
    tags: ["Frontend", "API", "UI/UX"],
    image: {
      src: "/images/hoshidex.jpg",
      alt: { en: "HoshiDex preview", es: "Vista previa HoshiDex" }
    },
    accent: "cyan",
    github: "https://github.com/Johanvasquezdev/HoshiDex"
  },
  {
    name: "RustyVault",
    type: { en: "Security / Vault System", es: "Seguridad / Sistema de boveda" },
    description: {
      en: "A security-first vault concept focused on secure storage, encryption principles, access control, and data protection.",
      es: "Un concepto de boveda con enfoque security-first para almacenamiento seguro, principios de cifrado, control de acceso y proteccion de datos."
    },
    tags: ["Security", "Encryption", "Access"],
    accent: "magenta"
  },
  {
    name: "AnalyzSales",
    type: { en: "Sales Analytics / Data Platform", es: "Analitica de ventas / Plataforma de datos" },
    description: {
      en: "A sales analytics concept focused on dashboards, KPIs, ETL pipelines, business intelligence, and data-driven insights.",
      es: "Un concepto de analitica de ventas enfocado en dashboards, KPIs, pipelines ETL, inteligencia de negocio e insights basados en datos."
    },
    tags: ["ETL", "BI", "KPIs"],
    accent: "cyan"
  },
  {
    name: "Velora Capital",
    type: { en: "FinTech / Finance Dashboard", es: "FinTech / Dashboard financiero" },
    description: {
      en: "A finance and capital dashboard concept focused on financial metrics, portfolio-style UI, analytics, and modern fintech design.",
      es: "Un concepto de dashboard financiero y de capital enfocado en metricas, UI tipo portafolio, analitica y diseno fintech moderno."
    },
    tags: ["FinTech", "Analytics", "Metrics"],
    accent: "violet"
  }
];
