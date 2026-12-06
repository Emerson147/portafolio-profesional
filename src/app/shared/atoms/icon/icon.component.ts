import { Component, inject, input, computed } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ICONS, IconName } from '../../../core/data/icons.data';

const BRAND_SVGS = new Set<string>(['github', 'linkedin']);

const MATERIAL_SYMBOLS = {
  arrowUpRight: 'arrow_outward',
  arrowRight: 'arrow_forward',
  arrowBack: 'arrow_back',
  arrowUpward: 'arrow_upward',
  externalLink: 'open_in_new',
  mail: 'mail',
  menu: 'menu',
  x: 'close',
  check: 'check',
  send: 'send',
  search: 'search',
  warning: 'warning',
  layers: 'layers',
  database: 'database',
  cloud: 'cloud',
  code2: 'code',
  gitBranch: 'account_tree',
  terminal: 'terminal',
  sprout: 'eco',
  home: 'home',
  person: 'person',
  account_tree: 'account_tree',
  design_services: 'design_services',
  rocket_launch: 'rocket_launch',
  engineering: 'engineering',
  reviews: 'reviews',
  article: 'article',
  location_on: 'location_on',
  schedule: 'schedule',
  work: 'work',
  school: 'school',
  verified: 'verified',
  download: 'download',
  palette: 'palette',
  security: 'security',
  deployed_code: 'deployed_code',
  web: 'web',
  speed: 'speed',
  architecture: 'architecture',
  light_mode: 'light_mode',
  dark_mode: 'dark_mode',
  dns: 'dns',
  api: 'api',
  science: 'science',
  hub: 'hub',
  auto_awesome: 'auto_awesome',
  content_copy: 'content_copy',
  spa: 'spa',
  park: 'park',
  toc: 'toc',
} as const;

export type MaterialIconName = IconName | keyof typeof MATERIAL_SYMBOLS;

@Component({
  selector: 'app-icon',
  standalone: true,
  template: `
    @if (symbolName(); as symbol) {
      <span
        class="material-symbols-outlined shrink-0"
        [class.ms-filled]="filled()"
        [class.ms-hover-fill]="hoverFill()"
        aria-hidden="true"
        [style.font-size.px]="size()"
        >{{ symbol }}</span
      >
    } @else {
      <span
        class="inline-flex items-center justify-center shrink-0"
        aria-hidden="true"
        [style.width.px]="size()"
        [style.height.px]="size()"
        [innerHTML]="iconSvg()"
      ></span>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      span ::ng-deep svg {
        width: 100%;
        height: 100%;
      }
    `,
  ],
})
export class IconComponent {
  name = input.required<MaterialIconName>();
  size = input<number>(24);
  filled = input<boolean>(false);
  hoverFill = input<boolean>(false);

  private sanitizer = inject(DomSanitizer);

  symbolName = computed<string | null>(() => {
    const key = this.name() as string;
    if (BRAND_SVGS.has(key)) return null;
    return MATERIAL_SYMBOLS[key as keyof typeof MATERIAL_SYMBOLS] ?? null;
  });

  iconSvg = computed<SafeHtml>(() => {
    const svg = ICONS[this.name() as IconName];
    return svg ? this.sanitizer.bypassSecurityTrustHtml(svg) : '';
  });
}
