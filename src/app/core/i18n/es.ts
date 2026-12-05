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
    title: 'Stack tecnológico',
    subtitle: 'Herramientas elegidas por madurez en producción, mantenibilidad y rendimiento.',
    main_stack: 'Núcleo habitual',
    year_singular: 'año',
    year_plural: 'años',
    categories: [
      { title: 'Backend Core', subtitle: 'Java & persistencia' },
      { title: 'Frontend', subtitle: 'Angular & UI systems' },
      { title: 'Infraestructura', subtitle: 'Contenedores & herramientas' },
      { title: 'Arquitectura', subtitle: 'Diseño & flujo' },
    ],
  },
  services: {
    title: 'Capacidades técnicas',
    subtitle: 'Desarrollo end-to-end orientado a plataformas empresariales y productos web mantenibles.',
    items: [
      {
        title: 'APIs y Microservicios',
        description:
          'Servicios REST en Java 21 y Spring Boot 3.5 con validación de dominio, JWT por roles y documentación OpenAPI.',
      },
      {
        title: 'Frontend Angular & Design Systems',
        description:
          'SPAs y PWAs con Angular Signals, lazy loading, tokens OKLCH y componentes accesibles sin librerías pesadas.',
      },
      {
        title: 'Arquitectura Hexagonal y DDD',
        description:
          'Separación de puertos, casos de uso transaccionales y adaptadores que aíslan la lógica de negocio.',
      },
      {
        title: 'Modelado de Bases de Datos',
        description:
          'Esquemas relacionales en PostgreSQL y SQL Server, optimización de consultas, índices y migraciones.',
      },
      {
        title: 'Docker y Despliegue Continuo',
        description:
          'Entornos reproducibles con Docker Compose, GitHub Actions y despliegue en Vercel, Render o VPS.',
      },
      {
        title: 'Auditoría y Refactoring',
        description:
          'Revisión de arquitectura, eliminación de cuellos de botella y cobertura con JUnit 5, Mockito y Vitest.',
      },
    ],
  },
  projects: {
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
    title: 'Iniciemos un proyecto',
    subtitle:
      'Disponible para roles como Full Stack Developer o consultoría técnica. Escríbeme y conversemos sobre tu plataforma.',
    status_available: 'Disponible para nuevos proyectos',
    email_label: 'Email directo',
    github_label: 'GitHub',
    linkedin_label: 'LinkedIn',
    location: 'Huancayo, Perú · GMT-5',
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
    rights: 'Todos los derechos reservados.',
    built_with: 'Angular 21 · Material 3 Expressive',
    social_aria: 'Redes sociales',
  },
  blog: {
    title: 'Jardín Digital',
    subtitle:
      'Notas técnicas sobre desarrollo de software, arquitectura backend/frontend y aprendizajes en producción.',
    status_seed: 'Semilla — idea inicial',
    status_growing: 'Creciendo — en desarrollo',
    status_evergreen: 'Perenne — artículo maduro',
    search_placeholder: 'Buscar artículos por título, tema o etiqueta...',
    search_label: 'Buscar artículos',
    all_tag: 'Todos',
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
};

export type Translations = typeof es;
