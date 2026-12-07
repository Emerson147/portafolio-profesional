import { Translations } from './es';

export const en: Translations = {
  nav: {
    skip_to_content: 'Skip to main content',
    profile: 'Profile',
    process: 'Methodology',
    projects: 'Projects',
    contact: 'Contact',
    blog: 'Blog',
    main_aria: 'Main navigation',
    back_to_top: 'Back to top',
    theme_to_light: 'Switch to light mode',
    theme_to_dark: 'Switch to dark mode',
    palette_label: 'Zen color palette',
    palette_title: 'Zen Palette',
    palettes: {
      jade: 'Jade',
      indigo: 'Indigo',
      amber: 'Amber',
      plum: 'Plum',
    },
    menu_open: 'Open menu',
    menu_close: 'Close menu',
  },
  hero: {
    headline: 'Clean systems built to scale.',
    subtitle:
      'Emerson Quijada, Full Stack Developer in Peru. I architect production platforms with Java 21, Spring Boot 3.5, Angular 21, and Design Systems.',
    cta_projects: 'View projects',
    cta_contact: 'Get in touch',
  },
  about: {
    kicker: 'Profile',
    title: 'About me',
    name: 'Emerson Quijada Rafael',
    subtitle: 'Full Stack Developer · Certified Computing Technician',
    bio1: 'I design and deploy end-to-end ERP/POS platforms, combining ',
    bio1_backend: 'Java 21, Spring Boot 3.5, and PostgreSQL 16',
    bio1_and: 'with reactive frontends in',
    bio1_frontend: 'Angular 21 (Signals) and Material 3 Expressive',
    bio2: 'I work with',
    bio2_bold: 'Hexagonal Architecture, DDD, and automated testing',
    bio2_mid: 'caring equally about transactional data integrity and',
    bio2_devops: 'interface craft and accessibility',
    bio2_end: 'all the way to production.',
    quote:
      'I build software around operational clarity: production systems that solve real business workflows without unnecessary complexity.',
    available: 'Available · Remote / Lima',
    location: 'Huancayo, Peru',
    cta_contact: 'Start a project',
    cta_cv_online: 'Online Resume',
    cta_cv_download: 'Download CV',
    stat_years: 'Years building software',
    stat_projects: 'Production systems',
    stat_focus: 'Technical focus',
    stat_focus_value: 'Full Stack',
    backend_label: 'Backend',
    frontend_label: 'Frontend',
  },
  process: {
    kicker: 'Workflow',
    title: 'Methodology',
    subtitle: 'Four clear stages from domain analysis to resilient production releases.',
    steps: [
      {
        num: '01',
        title: 'Domain & workflow',
        description:
          'Understand real operational workflows, business rules, and constraints before picking tools.',
        deliverable: 'Output: Domain map & scope',
      },
      {
        num: '02',
        title: 'Data & contracts',
        description:
          'Design relational schemas, hexagonal boundaries, and explicit, testable REST/JWT contracts.',
        deliverable: 'Output: Relational ERD & OpenAPI contracts',
      },
      {
        num: '03',
        title: 'Code & design system',
        description:
          'Implement use cases with unit test coverage and an accessible UI built on M3 Expressive tokens.',
        deliverable: 'Output: JUnit/Vitest suites & accessible UI',
      },
      {
        num: '04',
        title: 'Delivery & scale',
        description:
          'Package with Docker Compose, automate CI/CD pipelines, and prepare the system for steady growth.',
        deliverable: 'Output: Dockerized runtime & CI/CD',
      },
    ],
  },
  stack: {
    kicker: 'Capabilities',
    title: 'Tech stack',
    subtitle:
      'Tools chosen for what they solve in production: transactional integrity, domain clarity, and maintainable UI.',
    pillars: [
      {
        title: 'Backend & Persistence',
        subtitle: 'Transactional domain & data',
        items: [
          { name: 'Java 21', role: 'Records, clean structure, and strongly typed domain logic' },
          { name: 'Spring Boot 3.5', role: 'RESTful APIs, @Transactional boundaries, and OpenAPI' },
          { name: 'PostgreSQL 16', role: 'Variant-aware schemas, indexing, and query tuning' },
          { name: 'Spring Security & JWT', role: 'Stateless authentication and role-based access control' },
        ],
      },
      {
        title: 'Frontend & Design Systems',
        subtitle: 'Reactive interfaces & tokens',
        items: [
          { name: 'Angular 21 / 22', role: 'Signals, reactive PWAs, and modular standalone architecture' },
          { name: 'Tailwind CSS 4', role: '@theme token bridges, adaptive grids, and utility composition' },
          { name: 'Design Systems', role: 'OKLCH tokens, Material 3 Expressive, and accessibility' },
          { name: 'Next.js / React', role: 'SSR storefronts and dynamic catalog routes in production' },
        ],
      },
    ],
    layer_heading: 'Engineering & operations',
    layer_subtitle: 'Practices supporting each platform from domain modeling to production.',
    layer_aria: 'Engineering and operations layers',
    applied_in: 'In production:',
    layers: [
      {
        id: 'architecture',
        label: 'Architecture',
        applied: 'Importaciones DENRAF · La Peruanita · Library Management',
        cards: [
          {
            title: 'Hexagonal & DDD',
            detail:
              'Ports, transactional use cases, and adapters keeping core business rules decoupled.',
          },
          {
            title: 'Strategy Pattern',
            detail:
              'Swappable rules for stock rotation (Active/Slow/Frozen) and ABC classification.',
          },
          {
            title: 'Feature-Flag Reuse',
            detail:
              'Modular core adapted per business config (color, size, multi-currency) without forks.',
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
              'Unit tests covering components, OKLCH tokens, motion physics, and adaptive layouts.',
          },
          {
            title: 'JUnit 5 & Mockito',
            detail:
              'Isolated verification of domain rules, use cases, and transactional boundaries.',
          },
          {
            title: 'Explicit Contracts',
            detail:
              'Validated DTOs at boundaries with predictable error states and UI fallbacks.',
          },
        ],
      },
      {
        id: 'infra',
        label: 'Infrastructure',
        applied: 'Importaciones DENRAF · La Peruanita · Importaciones DEN',
        cards: [
          {
            title: 'Docker Compose',
            detail:
              'Reproducible containers orchestrating Spring Boot services and PostgreSQL.',
          },
          {
            title: 'Vercel, DigitalOcean & Render',
            detail:
              'Decoupled edge deployments for SSR/SPA apps alongside containerized Java APIs.',
          },
          {
            title: 'Reporting & PWA Flow',
            detail:
              'Accounting exports to Excel (Apache POI), PDF (OpenPDF), CSV, and alert workflows.',
          },
        ],
      },
    ],
  },
  services: {
    kicker: 'Services',
    title: 'Solutions',
    subtitle:
      'How I help your business or engineering team, focused directly on the problem to solve.',
    audience_label: 'Best for',
    outcomes_label: 'Deliverables',
    cta_label: 'Inquire about this',
    items: [
      {
        title: 'Custom ERP / POS Platforms',
        audience: 'Retail, importers & multi-venue sales',
        description:
          'Operational software to replace fragile spreadsheets with variant-level inventory, cash control, and real traceability.',
        outcomes: [
          'Multi-currency stock & live rotation tracking',
          'Role-based security & smooth daily workflows',
          'Accounting exports to Excel, PDF, and CSV',
        ],
        inquirySubject: 'Inquiry: Custom ERP / POS Platform',
      },
      {
        title: 'Product Frontend & Design Systems',
        audience: 'Product teams with UI debt or new builds',
        description:
          'Fast, accessible interfaces built on OKLCH design tokens and Material 3 Expressive without bloated UI frameworks.',
        outcomes: [
          'Reusable components & coherent token system',
          'Reactive flows prioritizing WCAG accessibility',
          'Unit-tested, maintainable frontend codebase',
        ],
        inquirySubject: 'Inquiry: Product Frontend & Design System',
      },
      {
        title: 'APIs, Architecture & Refactoring',
        audience: 'Full Stack teams & existing codebases',
        description:
          'Taming complex backends with clear domain boundaries, automated test coverage, and production-ready containers.',
        outcomes: [
          'Decoupled use cases under Hexagonal Architecture',
          'Unit test suites around core business rules',
          'Reproducible containerized server deployments',
        ],
        inquirySubject: 'Inquiry: APIs, Architecture & Refactoring',
      },
    ],
  },
  projects: {
    kicker: 'Portfolio',
    title: 'Featured projects',
    subtitle:
      'Production platforms and engineering labs with documented architecture, verifiable metrics, and case-study breakdowns.',
    filter_all: 'All',
    filter_aria: 'Filter projects by core stack',
    role_label: 'Role',
    year_label: 'Year',
    duration_label: 'Duration',
    metrics_heading: 'Key metrics',
    open_details: 'Open case study',
    close: 'Close case study',
    prev_project: 'Previous',
    next_project: 'Next',
    github: 'Repository',
    view_demo: 'Live demo',
    challenge_title: 'Problem architecture',
    solution_title: 'Technical execution',
    learnings_title: 'Key learnings',
    status_completed: 'Completed',
    status_in_progress: 'In progress',
    status_maintenance: 'Maintenance',
    translations: {
      'm3-expressive-ui': {
        desc: 'Design system and interactive Angular 22 web laboratory built from scratch on Material 3 Expressive, featuring POS, sales, inventory, finance, telemetry, and scheduling modules backed by 47 Vitest suites.',
        challenge:
          'Build a faithful Material 3 Expressive component library without heavy third-party UI frameworks, supporting dynamic OKLCH palettes, contrast modes, and adaptive layouts.',
        solution:
          'Engineered a 3-layer Design Token architecture (--md-ref, --md-sys, component) in OKLCH with Tailwind v4 @theme bridge, View Transitions API theme switching, spring motion curves, and 5 Window Size Classes.',
        learnings: [
          'Dynamic tonal palette generation in perceptual OKLCH space with accessible contrast levels.',
          'Expressive motion with spring curves, shape morphing, and View Transitions API.',
          'Adaptive navigation across the 5 official Material 3 Window Size Classes.',
          'Unit testing of components, physics tokens, and layouts with 47 Vitest suites.',
        ],
      },
      'importaciones-denraf': {
        desc: 'Production ERP/POS platform (Vercel + DigitalOcean) for trade-fair retail and import operations. Evolved from Angular/Supabase to Java 21, Spring Boot 3.5, Angular 21 (Signals), PostgreSQL 16, and Docker Compose.',
        date: '2025 - Present',
        challenge:
          'Unify trade-fair and physical store sales with variant-level inventory control, rotation analytics, accounting exports, and multi-tenant configuration.',
        solution:
          'Structured the Spring Boot 3.5 backend under pragmatic Hexagonal Architecture with @Transactional use cases, role-based JWT security, Strategy Pattern for fair settlement and ABC analysis, plus a modular Angular 21 Signals PWA.',
        learnings: [
          'Hexagonal Architecture and DDD with ports, transactional use cases, and JPA/Web adapters.',
          'Strategy Pattern for inventory rotation classification (Active, Slow, Frozen) and ABC analysis.',
          'Report exports to Excel (Apache POI), PDF (OpenPDF), and CSV.',
          'Unit testing of domain and use cases with JUnit 5 and Mockito.',
        ],
      },
      'calzados-la-peruanita': {
        title: 'La Peruanita Sales & Inventory System',
        desc: 'Production sales and inventory platform for a footwear retailer. Migrated from an unstable initial web release to a modular Full Stack core with Angular, Spring Boot, and PostgreSQL.',
        date: 'Jun 2025 - Nov 2025',
        challenge:
          'Replace a fragile initial release with a reliable platform managing hierarchical inventory (product, color, size) without duplicating core business code.',
        solution:
          'Adapted the modular DENRAF core enabling color/size feature flags over PostgreSQL, RESTful Spring Boot APIs with JWT auth, deployed across Render and Vercel.',
        learnings: [
          'Relational modeling for hierarchical variant inventory (product → color → size).',
          'Multi-business platform reuse via feature flag configuration.',
          'Stateless role-based security with Spring Security and JWT.',
        ],
      },
      'library-management': {
        desc: 'Web system for library loans and returns built with Spring Boot and MySQL, featuring catalog search, librarian/reader roles, and overdue penalties.',
        challenge:
          'Track book loans, returns, and due dates while enforcing separate permissions for librarians and readers.',
        solution:
          'Built REST endpoints in Spring Boot backed by MySQL for loan lifecycle tracking, title/author/category filtering, and penalty calculation.',
        learnings: [
          'Relational schema modeling in MySQL with Spring Data JPA.',
          'Role-based access and business rules for loans and returns.',
        ],
      },
      'importaciones-den': {
        desc: 'Server-side rendered e-commerce storefront built with Next.js App Router and Tailwind CSS for an imported apparel store.',
        challenge:
          'Deliver a fast, SEO-friendly product catalog with dynamic filtering and responsive mobile UX.',
        solution:
          'Built the storefront using Next.js App Router (SSR) and responsive Tailwind CSS layouts.',
        learnings: [
          'Server-side rendering and dynamic routes with Next.js App Router.',
          'Catalog filtering and mobile-first responsive UI with Tailwind CSS.',
        ],
      },
    },
  },
  contact: {
    kicker: 'Contact',
    title: "Let's start a project",
    subtitle:
      'Available for Full Stack Developer roles or technical consulting. Write to me and let us discuss your platform.',
    status_available: 'Available for new projects',
    email_label: 'Direct email',
    copy_email: 'Copy',
    copy_email_aria: 'Copy email address',
    copied: 'Copied',
    github_label: 'GitHub',
    linkedin_label: 'LinkedIn',
    location: 'Huancayo, Peru · GMT-5',
    availability_label: 'Availability',
    availability_value: 'Remote · GMT-5',
    response_label: 'Typical reply',
    response_value: '< 24 hours',
    name_label: 'Name',
    name_placeholder: 'Your name',
    email_field_label: 'Email',
    email_placeholder: 'you@example.com',
    subject_label: 'Subject (optional)',
    subject_placeholder: 'What is it about?',
    message_label: 'Message',
    message_placeholder: 'Tell me about your project or team...',
    submit: 'Send message',
    sending: 'Sending...',
    success_title: 'Message sent',
    success_body: 'I received your message. I will get back to you via email shortly.',
    success_again: 'Send another message',
    error_title: 'Could not send message',
    error_body:
      'There was a connection problem. Please try again or email me directly at emersontec147@gmail.com.',
    error_name: 'Enter your name',
    error_email: 'Enter a valid email',
    error_message: 'Minimum 10 characters',
  },
  footer: {
    headline: "Let's build solid software.",
    subtitle:
      'Full Stack Developer focused on clean architecture, business systems, and fast interfaces.',
    nav_projects: 'Projects',
    nav_garden: 'Digital Garden',
    back_to_top: 'Back to top',
    rights: 'All rights reserved.',
    built_with: 'Angular 21 · Material 3 Expressive · OKLCH',
    social_aria: 'Social links',
  },
  blog: {
    title: 'Digital Garden',
    subtitle:
      'Engineering notes on software design, backend/frontend architecture, and production lessons.',
    status_seed: 'Seed — initial note',
    status_growing: 'Growing — in progress',
    status_evergreen: 'Evergreen — mature article',
    search_placeholder: 'Search notes or topics...',
    search_label: 'Search articles',
    clear_search: 'Clear search',
    all_tag: 'All',
    featured_badge: 'Featured guide',
    reading_label: 'Read time',
    published_label: 'Published',
    maturity_label: 'Stage',
    toc_title: 'On this page',
    prev_article: 'Previous article',
    next_article: 'Next article',
    copy_code: 'Copy',
    copied_code: 'Copied',
    read: 'Read article',
    read_time: 'min read',
    no_results: 'No articles matched your search.',
    back: 'Back to portfolio',
    back_garden: 'Back to Garden',
    breadcrumb_portfolio: 'Portfolio',
    breadcrumb_garden: 'Garden',
    related: 'Related articles',
    not_found_title: 'Article not found',
    not_found_body: 'This article does not exist or has moved within the garden.',
    not_found_cta: 'Back to Garden',
    status_label_seed: 'Seed',
    status_label_growing: 'Growing',
    status_label_evergreen: 'Evergreen',
    count_singular: 'published article',
    count_plural: 'published articles',
    scroll_top: 'Back to top',
  },
  seo: {
    home_title: 'Emerson Quijada | MigatteDev - Full Stack Developer',
    home_description:
      'Portfolio of Emerson Quijada Rafael (MigatteDev) — Full Stack Developer specialized in Java 21, Spring Boot 3.5, Angular, Hexagonal Architecture, and Material 3 Expressive Design Systems.',
    blog_title: 'Digital Garden — MigatteDev',
    blog_description:
      'Engineering notes on software design, backend/frontend architecture, and production lessons.',
  },
};
