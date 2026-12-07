export const es = {
  nav: {
    skip_to_content: 'Saltar al contenido principal',
    profile: 'Perfil',
    process: 'Metodología',
    projects: 'Proyectos',
    contact: 'Contacto',
    blog: 'Blog',
    main_aria: 'Navegación principal',
    back_to_top: 'Volver al inicio',
    theme_to_light: 'Activar modo día',
    theme_to_dark: 'Activar modo noche',
    palette_label: 'Paleta de color Zen',
    palette_title: 'Paleta Zen',
    palettes: {
      jade: 'Jade',
      indigo: 'Índigo',
      amber: 'Ámbar',
      plum: 'Ciruela',
    },
    menu_open: 'Abrir menú',
    menu_close: 'Cerrar menú',
  },
  hero: {
    headline: 'Sistemas limpios que escalan negocios.',
    subtitle:
      'Emerson Quijada, Full Stack Developer en Huancayo. Diseño plataformas web en producción con Java 21, Spring Boot 3.5, Angular 21 y Design Systems.',
    cta_projects: 'Ver proyectos',
    cta_contact: 'Hablemos',
  },
  about: {
    kicker: 'Perfil',
    title: 'Sobre mí',
    name: 'Emerson Quijada Rafael',
    subtitle: 'Full Stack Developer · Técnico Titulado en Computación',
    bio1: 'Diseño y despliego aplicaciones empresariales ERP/POS de punta a punta, combinando ',
    bio1_backend: 'Java 21, Spring Boot 3.5 y PostgreSQL 16',
    bio1_and: 'con frontends reactivos en',
    bio1_frontend: 'Angular 21 (Signals) y Material 3 Expressive',
    bio2: 'Trabajo bajo',
    bio2_bold: 'Arquitectura Hexagonal, DDD y pruebas automatizadas',
    bio2_mid: 'cuidando tanto la integridad transaccional de los datos como la',
    bio2_devops: 'calidad de interfaz y accesibilidad',
    bio2_end: 'desde el dominio hasta producción.',
    quote:
      'Construyo software enfocado en claridad operativa: sistemas en producción que resuelven procesos reales de negocio sin deuda innecesaria.',
    available: 'Disponible · Remoto / Lima',
    location: 'Huancayo, Perú',
    cta_contact: 'Iniciar proyecto',
    cta_cv_online: 'CV Online',
    cta_cv_download: 'Descargar CV',
    stat_years: 'Años construyendo software',
    stat_projects: 'Sistemas en producción',
    stat_focus: 'Enfoque técnico',
    stat_focus_value: 'Full Stack',
    backend_label: 'Backend',
    frontend_label: 'Frontend',
  },
  process: {
    kicker: 'Proceso',
    title: 'Metodología',
    subtitle: 'Cuatro etapas claras desde el análisis del dominio hasta el despliegue estable.',
    steps: [
      {
        num: '01',
        title: 'Dominio y necesidad',
        description:
          'Entendemos los flujos operativos reales, reglas de negocio y restricciones antes de elegir herramientas.',
        deliverable: 'Entregable: Mapa de dominio y alcance',
      },
      {
        num: '02',
        title: 'Modelo y contratos',
        description:
          'Diseñamos el esquema relacional, los límites hexagonales y contratos REST/JWT claros y testeables.',
        deliverable: 'Entregable: ERD PostgreSQL y contratos OpenAPI',
      },
      {
        num: '03',
        title: 'Código y sistema de diseño',
        description:
          'Implementamos casos de uso con cobertura unitaria y una interfaz accesible sobre tokens M3 Expressive.',
        deliverable: 'Entregable: Suite JUnit/Vitest y UI accesible',
      },
      {
        num: '04',
        title: 'Despliegue y evolución',
        description:
          'Empaquetamos con Docker Compose, automatizamos pipelines y dejamos el sistema listo para crecer.',
        deliverable: 'Entregable: Contenedores y CI/CD en producción',
      },
    ],
  },
  stack: {
    kicker: 'Capacidades',
    title: 'Stack tecnológico',
    subtitle:
      'Herramientas elegidas por lo que resuelven en producción: consistencia transaccional, claridad de dominio y UI mantenible.',
    pillars: [
      {
        title: 'Backend & Persistencia',
        subtitle: 'Dominio transaccional y datos',
        items: [
          { name: 'Java 21', role: 'Records, código limpio y lógica de dominio tipada' },
          { name: 'Spring Boot 3.5', role: 'APIs RESTful, @Transactional y contratos OpenAPI' },
          { name: 'PostgreSQL 16', role: 'Esquemas relacionales por variantes, índices y consultas' },
          { name: 'Spring Security & JWT', role: 'Autenticación stateless y control de acceso por roles' },
        ],
      },
      {
        title: 'Frontend & Design Systems',
        subtitle: 'Interfaces reactivas y tokens',
        items: [
          { name: 'Angular 21 / 22', role: 'Signals, PWAs reactivas y arquitectura modular' },
          { name: 'Tailwind CSS 4', role: 'Puente @theme, grids adaptativos y estilos componibles' },
          { name: 'Design Systems', role: 'Tokens en OKLCH, Material 3 Expressive y accesibilidad' },
          { name: 'Next.js / React', role: 'Storefronts con renderizado SSR y rutas dinámicas' },
        ],
      },
    ],
    layer_heading: 'Ingeniería y operación',
    layer_subtitle: 'Prácticas que sostienen cada sistema desde el modelo hasta producción.',
    layer_aria: 'Capas de ingeniería y operación',
    applied_in: 'En producción:',
    layers: [
      {
        id: 'architecture',
        label: 'Arquitectura',
        applied: 'Importaciones DENRAF · La Peruanita · Library Management',
        cards: [
          {
            title: 'Hexagonal & DDD',
            detail:
              'Puertos, casos de uso transaccionales y adaptadores que aíslan el negocio del framework.',
          },
          {
            title: 'Strategy Pattern',
            detail:
              'Reglas intercambiables para rotación de stock (Activo/Lento/Congelado) y análisis ABC.',
          },
          {
            title: 'Reuso por Feature Flags',
            detail:
              'Base modular adaptable por configuración (color, talla, monedas) sin duplicar lógica.',
          },
        ],
      },
      {
        id: 'testing',
        label: 'Testing & QA',
        applied: 'M3 Expressive UI · Importaciones DENRAF',
        cards: [
          {
            title: 'Vitest (47 suites)',
            detail:
              'Tests unitarios de componentes, tokens OKLCH, física de motion y layouts adaptativos.',
          },
          {
            title: 'JUnit 5 & Mockito',
            detail:
              'Verificación aislada de casos de uso, reglas de negocio y flujos transaccionales.',
          },
          {
            title: 'Contratos y bordes claros',
            detail:
              'Validación estricta de DTOs, estados explícitos de error y fallbacks predecibles.',
          },
        ],
      },
      {
        id: 'infra',
        label: 'Infraestructura',
        applied: 'Importaciones DENRAF · La Peruanita · Importaciones DEN',
        cards: [
          {
            title: 'Docker Compose',
            detail:
              'Entornos reproducibles para backend Spring Boot y PostgreSQL listos para servidor.',
          },
          {
            title: 'Vercel, DigitalOcean & Render',
            detail:
              'Despliegue separado de frontends SPA/SSR en edge y APIs Java contenedorizadas.',
          },
          {
            title: 'Reportería & Flujo PWA',
            detail:
              'Exportación contable a Excel (Apache POI), PDF (OpenPDF), CSV y operación fluida.',
          },
        ],
      },
    ],
  },
  services: {
    kicker: 'Servicios',
    title: 'Soluciones',
    subtitle:
      'Cómo puedo aportar en tu negocio o equipo técnico, directo al problema que necesitas resolver.',
    audience_label: 'Ideal para',
    outcomes_label: 'Entregables',
    cta_label: 'Consultar por esta solución',
    items: [
      {
        title: 'Plataformas ERP / POS a medida',
        audience: 'Comercios e importadoras',
        description:
          'Sistemas operativos para dejar atrás planillas frágiles: inventario por variantes, caja y control real.',
        outcomes: [
          'Stock multi-moneda y rotación en tiempo real',
          'Seguridad por roles y flujo diario sin fricción',
          'Exportación contable a Excel, PDF y CSV',
        ],
        inquirySubject: 'Consulta: Plataforma ERP / POS a medida',
      },
      {
        title: 'Frontend de Producto & Design Systems',
        audience: 'Equipos y producto digital',
        description:
          'Interfaces rápidas y accesibles con tokens OKLCH y Material 3 Expressive, sin librerías pesadas.',
        outcomes: [
          'Componentes reutilizables y sistema de tokens claro',
          'Flujos reactivos con foco en accesibilidad WCAG',
          'Base testeada y mantenible a largo plazo',
        ],
        inquirySubject: 'Consulta: Frontend de Producto & Design System',
      },
      {
        title: 'APIs, Arquitectura & Refactoring',
        audience: 'Equipos Full Stack y APIs',
        description:
          'Ordenamiento de backends complejos, separación limpia de dominio, pruebas unitarias y entornos en producción.',
        outcomes: [
          'Casos de uso desacoplados bajo Arquitectura Hexagonal',
          'Suites unitarias en reglas críticas de negocio',
          'Contenedores reproducibles listos para despliegue',
        ],
        inquirySubject: 'Consulta: APIs, Arquitectura y Refactoring',
      },
    ],
  },
  projects: {
    kicker: 'Portafolio',
    title: 'Proyectos destacados',
    subtitle:
      'Sistemas reales y laboratorios de ingeniería con arquitectura documentada, métricas concretas y acceso a detalle técnico.',
    filter_all: 'Todos',
    filter_aria: 'Filtrar proyectos por stack núcleo',
    role_label: 'Rol',
    year_label: 'Año',
    duration_label: 'Duración',
    metrics_heading: 'Métricas clave',
    open_details: 'Abrir caso técnico',
    close: 'Cerrar caso técnico',
    prev_project: 'Anterior',
    next_project: 'Siguiente',
    github: 'Repositorio',
    view_demo: 'Demo en vivo',
    challenge_title: 'Arquitectura del problema',
    solution_title: 'Ejecución técnica',
    learnings_title: 'Aprendizajes clave',
    status_completed: 'Completado',
    status_in_progress: 'En progreso',
    status_maintenance: 'Mantenimiento',
    translations: {} as Record<
      string,
      {
        title?: string;
        desc?: string;
        role?: string;
        date?: string;
        duration?: string;
        challenge?: string;
        solution?: string;
        learnings?: string[];
      }
    >,
  },
  contact: {
    kicker: 'Contacto',
    title: 'Iniciemos un proyecto',
    subtitle:
      'Disponible para roles como Full Stack Developer o consultoría técnica. Escríbeme y conversemos sobre tu plataforma.',
    status_available: 'Disponible para nuevos proyectos',
    email_label: 'Email directo',
    copy_email: 'Copiar',
    copy_email_aria: 'Copiar correo electrónico',
    copied: 'Copiado',
    github_label: 'GitHub',
    linkedin_label: 'LinkedIn',
    location: 'Huancayo, Perú · GMT-5',
    availability_label: 'Modalidad',
    availability_value: 'Remoto · Huancayo / Lima',
    response_label: 'Respuesta habitual',
    response_value: '< 24 horas',
    name_label: 'Nombre',
    name_placeholder: 'Tu nombre',
    email_field_label: 'Email',
    email_placeholder: 'tucorreo@ejemplo.com',
    subject_label: 'Asunto (opcional)',
    subject_placeholder: '¿De qué trata?',
    message_label: 'Mensaje',
    message_placeholder: 'Cuéntame sobre tu proyecto o equipo...',
    submit: 'Enviar mensaje',
    sending: 'Enviando...',
    success_title: 'Mensaje enviado',
    success_body: 'Recibí tu mensaje correctamente. Te responderé pronto a tu correo.',
    success_again: 'Enviar otro mensaje',
    error_title: 'No se pudo enviar el mensaje',
    error_body:
      'Ocurrió un problema de conexión. Inténtalo de nuevo o escríbeme a emersontec147@gmail.com.',
    error_name: 'Ingresa tu nombre',
    error_email: 'Ingresa un email válido',
    error_message: 'Mínimo 10 caracteres',
  },
  footer: {
    headline: 'Construyamos software sólido.',
    subtitle:
      'Full Stack Developer enfocado en arquitectura limpia, sistemas empresariales e interfaces rápidas.',
    nav_projects: 'Proyectos',
    nav_garden: 'Jardín Digital',
    back_to_top: 'Volver arriba',
    rights: 'Todos los derechos reservados.',
    built_with: 'Angular 21 · Material 3 Expressive · OKLCH',
    social_aria: 'Redes sociales',
  },
  blog: {
    title: 'Jardín Digital',
    subtitle:
      'Notas técnicas sobre desarrollo de software, arquitectura backend/frontend y aprendizajes en producción.',
    status_seed: 'Semilla — idea inicial',
    status_growing: 'Creciendo — en desarrollo',
    status_evergreen: 'Perenne — artículo maduro',
    search_placeholder: 'Buscar notas o temas...',
    search_label: 'Buscar artículos',
    clear_search: 'Limpiar búsqueda',
    all_tag: 'Todos',
    featured_badge: 'Guía destacada',
    reading_label: 'Lectura',
    published_label: 'Publicado',
    maturity_label: 'Madurez',
    toc_title: 'En este artículo',
    prev_article: 'Artículo anterior',
    next_article: 'Siguiente artículo',
    copy_code: 'Copiar',
    copied_code: 'Copiado',
    read: 'Leer artículo',
    read_time: 'min de lectura',
    no_results: 'No se encontraron artículos para esa búsqueda.',
    back: 'Volver al portafolio',
    back_garden: 'Volver al Jardín',
    breadcrumb_portfolio: 'Portafolio',
    breadcrumb_garden: 'Jardín',
    related: 'Artículos relacionados',
    not_found_title: 'Artículo no encontrado',
    not_found_body: 'Este artículo no existe o fue movido dentro del jardín.',
    not_found_cta: 'Volver al Jardín',
    status_label_seed: 'Semilla',
    status_label_growing: 'Creciendo',
    status_label_evergreen: 'Perenne',
    count_singular: 'artículo publicado',
    count_plural: 'artículos publicados',
    scroll_top: 'Volver arriba',
  },
  seo: {
    home_title: 'Emerson Quijada | MigatteDev - Full Stack Developer',
    home_description:
      'Portafolio de Emerson Quijada Rafael (MigatteDev) — Full Stack Developer especializado en Java, Spring Boot, Angular, Arquitectura Hexagonal y Design Systems M3 Expressive.',
    blog_title: 'Jardín Digital — MigatteDev',
    blog_description:
      'Notas técnicas sobre desarrollo de software, arquitectura backend/frontend y aprendizajes en producción.',
  },
};

export type Translations = typeof es;
