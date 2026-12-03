import { ProjectVisualType } from './icons.data';

export interface ProjectMetrics {
  users?: string;
  uptime?: string;
  performance?: string;
}

export interface Project {
  slug: string;
  title: string;
  type: ProjectVisualType;
  desc: string;
  tags: string[];
  github?: string;
  demo?: string;
  role: string;
  date: string;
  duration?: string;
  status: 'Completado' | 'En Progreso' | 'Mantenimiento';
  metrics?: ProjectMetrics;
  image?: string;
  // Detail page fields
  challenge?: string;
  solution?: string;
  learnings?: string[];
  gallery?: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'm3-expressive-ui',
    title: 'M3 Expressive UI · Design System & ERP Showcase',
    type: 'DASHBOARD',
    desc: 'Sistema de diseño y laboratorio web en Angular 22 desde cero basado en Material 3 Expressive, con módulos interactivos de POS, ventas, inventario, finanzas, telemetría y agenda, respaldado por 47 suites de tests en Vitest.',
    tags: ['Angular', 'Tailwind', 'Design Systems', 'Vitest'],
    github: 'https://github.com/Emerson147/m3-expresive-laboratory',
    demo: 'https://m3-expresive.vercel.app/overview',
    role: 'Frontend Architect',
    date: '2026',
    status: 'Completado',
    challenge:
      'Construir una biblioteca de componentes fiel a Material 3 Expressive sin depender de librerías externas de UI, soportando paletas dinámicas en tiempo real, alto contraste y layouts adaptativos.',
    solution:
      'Implementé una arquitectura de Design Tokens en 3 capas (--md-ref, --md-sys y componente) sobre espacio perceptual OKLCH con puente @theme para Tailwind v4, transiciones de tema con View Transitions API, física spring y 5 Window Size Classes.',
    learnings: [
      'Generación dinámica de paletas tonales en espacio perceptual OKLCH y niveles de contraste.',
      'Motion expresivo con curvas spring, Shape Morphing y View Transitions API.',
      'Navegación adaptativa por las 5 Window Size Classes oficiales de Material 3.',
      'Testing unitario de componentes, física y layout con 47 suites en Vitest.',
    ],
  },
  {
    slug: 'importaciones-denraf',
    title: 'Importaciones DENRAF',
    type: 'PLATFORM',
    desc: 'Plataforma ERP/POS en producción (Vercel + Digital Ocean) para importación y venta en ferias. Evolucionó de Angular/Supabase a Java 21, Spring Boot 3.5, Angular 21 (Signals), PostgreSQL 16 y Docker Compose.',
    tags: ['Spring Boot', 'Angular', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Emerson147/denraf-backend',
    demo: 'https://demo-denraf.vercel.app',
    role: 'Full Stack Developer',
    date: '2025 - Actual',
    status: 'Completado',
    challenge:
      'Unificar la operación de ventas en ferias y tienda física con control de inventario por variantes, análisis de rotación, reportes contables y configuración adaptable a distintos rubros.',
    solution:
      'Estructuré el backend en Spring Boot 3.5 bajo Arquitectura Hexagonal pragmática con @Transactional, seguridad JWT por roles, Strategy Pattern para liquidación por ferias y análisis ABC, más un frontend modular en Angular 21 con Signals, PWA y alertas reactivas en memoria.',
    learnings: [
      'Arquitectura Hexagonal y DDD con puertos, casos de uso transaccionales y adaptadores JPA/Web.',
      'Strategy Pattern para clasificación de rotación de inventario (Activo, Lento, Congelado) y análisis ABC.',
      'Exportación de reportes a Excel (Apache POI), PDF (OpenPDF) y CSV.',
      'Pruebas unitarias de casos de uso y dominio con JUnit 5 y Mockito.',
    ],
  },
  {
    slug: 'calzados-la-peruanita',
    title: 'Sistema de Ventas e Inventario La Peruanita',
    type: 'PLATFORM',
    desc: 'Sistema de ventas e inventario en producción para una tienda de calzados. Evolucionó desde una primera entrega web hacia la base modular Full Stack con Angular, Spring Boot y PostgreSQL.',
    tags: ['Spring Boot', 'Angular', 'PostgreSQL', 'JWT'],
    role: 'Full Stack Developer',
    date: 'Jun 2025 - Nov 2025',
    status: 'Completado',
    challenge:
      'Reemplazar una primera versión con fallas por una plataforma estable que manejara inventario jerárquico (producto, color y talla) sin duplicar código base.',
    solution:
      'Adapté la plataforma modular de DENRAF habilitando los feature flags de tallas y colores sobre PostgreSQL, APIs RESTful con Spring Boot + JWT y despliegue en Render y Vercel.',
    learnings: [
      'Modelado relacional de inventario jerárquico por variantes (producto → color → talla).',
      'Reutilización de plataforma base mediante configuración por feature flags.',
      'Seguridad stateless con Spring Security y JWT por roles.',
    ],
  },
  {
    slug: 'library-management',
    title: 'Library Management System',
    type: 'PLATFORM',
    desc: 'Sistema web para gestión de préstamos y devoluciones en bibliotecas con Spring Boot y MySQL, control de catálogo, roles de bibliotecario/lector y penalizaciones.',
    tags: ['Java', 'Spring Boot', 'MySQL'],
    github: 'https://github.com/Emerson147/library-management',
    role: 'Backend Developer',
    date: '2024',
    status: 'Completado',
    challenge:
      'Controlar préstamos, devoluciones y vencimientos separando permisos entre bibliotecarios y lectores.',
    solution:
      'Implementé endpoints REST en Spring Boot con persistencia relacional en MySQL para el seguimiento de préstamos, búsqueda por título/autor/categoría y cálculo de penalizaciones.',
    learnings: [
      'Modelado relacional en MySQL con Spring Data JPA.',
      'Gestión de roles y reglas de negocio para préstamos y devoluciones.',
    ],
  },
  {
    slug: 'importaciones-den',
    title: 'Importaciones DEN',
    type: 'PLATFORM',
    desc: 'E-commerce con renderizado del lado del servidor desarrollado con Next.js App Router y Tailwind CSS para una tienda de ropa importada.',
    tags: ['Next.js', 'React', 'Tailwind', 'Responsive'],
    demo: 'https://importaciones-den.vercel.app/',
    role: 'Frontend Developer',
    date: '2025',
    status: 'Completado',
    challenge:
      'Ofrecer un catálogo rápido e indexable con filtros dinámicos y buena experiencia en dispositivos móviles.',
    solution:
      'Construí el storefront con Next.js App Router (SSR) y diseño responsive con Tailwind CSS.',
    learnings: [
      'Renderizado SSR y rutas dinámicas con Next.js App Router.',
      'Filtrado de catálogo y maquetación responsive con Tailwind CSS.',
    ],
  },
];
