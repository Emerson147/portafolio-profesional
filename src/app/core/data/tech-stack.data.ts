export interface TechGroup {
  area: string;
  techs: string[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    area: 'Backend Core',
    techs: ['Java 21', 'Spring Boot 3.5', 'PostgreSQL 16', 'Spring Security / JWT'],
  },
  {
    area: 'Frontend Moderno',
    techs: ['Angular 21/22 (Signals)', 'Tailwind CSS 4', 'Design Systems (M3)', 'OKLCH / CSS Tokens'],
  },
  {
    area: 'Testing & Herramientas',
    techs: ['JUnit 5 / Mockito', 'Vitest', 'Docker Compose', 'Postman / Bruno'],
  },
  {
    area: 'Arquitectura',
    techs: ['Arquitectura Hexagonal', 'DDD', 'RESTful APIs', 'Git / GitHub'],
  },
];

export const FEATURED_TECHS = ['Spring Boot', 'Angular', 'PostgreSQL'];
