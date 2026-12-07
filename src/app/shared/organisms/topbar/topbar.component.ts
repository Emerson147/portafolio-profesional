import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { prefersReducedMotion } from '../../../core/utils/dom.util';
import { LogoComponent } from '../../atoms/logo/logo.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { NAVIGATION, NavItem } from '../../../core/data/navigation.data';
import { GsapService } from '../../../core/services/gsap.service';
import { ThemeService, ZenPaletteId } from '../../../core/services/theme.service';
import { TranslateService } from '../../../core/services/translate.service';

const HOME_ANCHORS = ['about', 'process', 'projects', 'contact-form'] as const;
type HomeAnchor = (typeof HOME_ANCHORS)[number];

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterLink, LogoComponent, IconComponent],
  template: `
    <a href="#main-content" class="skip-link">
      {{ i18n.t().nav.skip_to_content }}
    </a>

    <header class="w-full h-[4.25rem] px-3 sm:px-6 flex items-center justify-center pointer-events-none">
      <div
        #topbarCapsule
        class="topbar-capsule pointer-events-auto relative w-full mx-auto flex items-center justify-between gap-2 sm:gap-5 rounded-m3-full border"
        [class.topbar-capsule--floating]="isScrolled() || mobileOpen() || mobileClosing()"
      >
        <div class="shrink-0 flex items-center">
          <app-logo />
        </div>

        <!-- Single semantic <nav> landmark: inline M3 pills on md+, floating capsule sheet on mobile -->
        <nav [attr.aria-label]="i18n.t().nav.main_aria" class="flex items-center">
          <ul
            #navList
            id="primary-nav-list"
            class="nav-pill-track md:flex md:flex-row md:items-center md:gap-1"
            [class.nav-pill-ready]="navPillReady()"
            [class.nav-pill-animate]="navPillAnimate()"
            [class.mobile-sheet-open]="mobileOpen()"
            [class.mobile-sheet-closing]="mobileClosing()"
            [style.--nav-pill-x]="navPillX()"
            [style.--nav-pill-w]="navPillW()"
          >
            @for (item of navigation; track item.labelKey; let i = $index) {
              @let active = isItemActive(item);
              @let label = i18n.t().nav[item.labelKey];
              <li class="nav-item shrink-0" [style.--nav-item-idx]="i">
                @if (item.type === 'route') {
                  <a
                    [routerLink]="item.href"
                    (click)="closeMobile()"
                    [attr.aria-current]="active ? 'page' : null"
                    [class]="navPillClass(active)"
                  >
                    <ng-container *ngTemplateOutlet="navLabel; context: { label, active }" />
                  </a>
                } @else {
                  <a
                    [href]="'/#' + item.fragment"
                    (click)="onAnchorClick($event, item)"
                    [attr.aria-current]="active ? 'location' : null"
                    [class]="navPillClass(active)"
                  >
                    <ng-container *ngTemplateOutlet="navLabel; context: { label, active }" />
                  </a>
                }
              </li>
            }
          </ul>

          <ng-template #navLabel let-label="label" let-active="active">
            <span class="inline-flex items-center gap-1.5">
              @if (active) {
                <span
                  class="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                  aria-hidden="true"
                ></span>
              }
              <span>{{ label }}</span>
            </span>
          </ng-template>
        </nav>

        <!-- Utility controls: language, Zen OKLCH pigment selector, dark/light toggle, mobile menu -->
        <div class="shrink-0 flex items-center gap-0.5 sm:gap-1">
          <span class="hidden md:block h-4 w-px bg-outline-sub/80 mr-1.5" aria-hidden="true"></span>

          <button
            type="button"
            (click)="i18n.toggle()"
            class="state-layer focus-ring-m3 min-h-10 min-w-10 px-2.5 rounded-m3-full font-mono text-[13px] font-medium text-muted hover:text-main hover:bg-surface-box transition-[background-color,color,transform] duration-200 active:scale-[0.96] cursor-pointer"
            [attr.aria-label]="
              i18n.lang() === 'es' ? 'EN — Switch to English' : 'ES — Cambiar a Español'
            "
          >
            {{ i18n.lang() === 'es' ? 'EN' : 'ES' }}
          </button>

          <!-- Zen pigment selector (Popover API with CSS Anchor Positioning + viewport fallback) -->
          <div class="relative flex items-center">
            <button
              #paletteTrigger
              type="button"
              id="zen-palette-trigger"
              [attr.popovertarget]="supportsPopover ? 'zen-palette-popover' : null"
              (click)="onPaletteTriggerClick()"
              class="state-layer focus-ring-m3 relative min-h-10 min-w-10 rounded-m3-full flex items-center justify-center transition-[background-color,color,transform] duration-200 active:scale-[0.96] cursor-pointer"
              [class.bg-primary-box]="paletteOpen()"
              [class.text-on-primary-box]="paletteOpen()"
              [class.text-muted]="!paletteOpen()"
              [class.hover:text-main]="!paletteOpen()"
              [class.hover:bg-surface-box]="!paletteOpen()"
              [attr.aria-expanded]="paletteOpen()"
              aria-controls="zen-palette-popover"
              [attr.aria-label]="i18n.t().nav.palette_label"
            >
              <app-icon name="palette" [size]="18" />
            </button>

            <span
              class="zen-palette-dot pointer-events-none absolute bottom-0.5 right-0.5 w-2.5 h-2.5 rounded-full"
              [style.background-color]="activeSwatch()"
              aria-hidden="true"
            ></span>

            <div
              #palettePanel
              id="zen-palette-popover"
              [attr.popover]="supportsPopover ? 'auto' : null"
              [hidden]="!supportsPopover && !paletteOpen()"
              (toggle)="onPopoverToggle($event)"
              role="group"
              [attr.aria-label]="i18n.t().nav.palette_label"
              class="zen-palette-panel p-2.5 rounded-m3-xl border border-outline-sub shadow-m3-level3"
            >
              <p class="px-2 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {{ i18n.t().nav.palette_title }}
              </p>
              <div class="grid grid-cols-2 gap-1.5 min-w-[216px]">
                @for (palette of theme.palettes; track palette.id) {
                  @let selected = theme.paletteId() === palette.id;
                  <button
                    type="button"
                    (click)="selectPalette(palette.id, $event)"
                    [attr.aria-pressed]="selected"
                    class="focus-ring-m3 flex items-center justify-between gap-2 px-2.5 py-2 rounded-m3-md text-xs transition-[background-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer text-left"
                    [class.bg-primary-box]="selected"
                    [class.text-on-primary-box]="selected"
                    [class.font-semibold]="selected"
                    [class.font-medium]="!selected"
                    [class.text-main]="!selected"
                    [class.hover:bg-surface-high]="!selected"
                  >
                    <span class="flex items-center gap-2 min-w-0">
                      <span
                        class="w-3.5 h-3.5 rounded-full shrink-0 border border-outline/40"
                        [style.background-color]="palette.swatch"
                        aria-hidden="true"
                      ></span>
                      <span class="truncate">{{ i18n.t().nav.palettes[palette.id] }}</span>
                    </span>
                    @if (selected) {
                      <app-icon name="check" [size]="14" class="text-primary shrink-0" />
                    }
                  </button>
                }
              </div>
            </div>
          </div>

          <button
            type="button"
            (click)="theme.toggle($event)"
            class="state-layer focus-ring-m3 min-h-10 min-w-10 rounded-m3-full flex items-center justify-center text-muted hover:text-main hover:bg-surface-box transition-[background-color,color,transform] duration-200 active:scale-[0.96] cursor-pointer"
            [attr.aria-label]="
              theme.isDark() ? i18n.t().nav.theme_to_light : i18n.t().nav.theme_to_dark
            "
          >
            <app-icon [name]="theme.isDark() ? 'light_mode' : 'dark_mode'" [size]="19" />
          </button>

          <button
            type="button"
            (click)="toggleMobile()"
            class="md:hidden state-layer focus-ring-m3 min-h-10 min-w-10 rounded-m3-full flex items-center justify-center text-muted hover:text-main hover:bg-surface-box transition-[background-color,color,transform] duration-200 active:scale-[0.96] cursor-pointer"
            [attr.aria-expanded]="mobileOpen()"
            aria-controls="primary-nav-list"
            [attr.aria-label]="
              mobileOpen() ? i18n.t().nav.menu_close : i18n.t().nav.menu_open
            "
          >
            <app-icon [name]="mobileOpen() ? 'x' : 'menu'" [size]="18" />
          </button>
        </div>
      </div>
    </header>
  `,
  styles: [
    `
      :host {
        display: block;
        position: sticky;
        top: 0;
        z-index: 40;
      }

      /* M3 Expressive Floating Capsule morphing inside constant-height header wrapper */
      .topbar-capsule {
        max-width: 72rem;
        padding: 0.45rem 0.25rem;
        background-color: transparent;
        border-color: transparent;
        box-shadow: none;
        transform: translateY(0);
        transition:
          max-width 340ms var(--md-sys-motion-easing-emphasized, cubic-bezier(0.2, 0, 0, 1)),
          transform 340ms var(--md-sys-motion-easing-emphasized, cubic-bezier(0.2, 0, 0, 1)),
          padding 280ms var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
          background-color 240ms var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
          border-color 240ms var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1)),
          box-shadow 280ms var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
      }

      .topbar-capsule--floating {
        max-width: 54rem;
        padding: 0.375rem 0.875rem;
        transform: translateY(0.375rem);
        background-color: color-mix(in oklab, var(--md-sys-color-surface-container-lowest) 93%, transparent);
        backdrop-filter: blur(24px) saturate(1.15);
        -webkit-backdrop-filter: blur(24px) saturate(1.15);
        border-color: color-mix(in oklab, var(--md-sys-color-outline-variant) 90%, transparent);
        box-shadow: var(--md-sys-elevation-level2);
      }

      :host-context(.dark) .topbar-capsule--floating {
        background-color: color-mix(in oklab, var(--md-sys-color-surface-container-high) 92%, transparent);
      }

      @media (min-width: 640px) {
        .topbar-capsule--floating {
          padding-inline: 1.25rem;
        }
      }

      .zen-palette-dot {
        box-shadow: 0 0 0 2px var(--md-sys-color-surface);
      }

      .zen-palette-panel {
        z-index: 60;
        background-color: color-mix(in oklab, var(--md-sys-color-surface-container-low) 95%, transparent);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
      }

      :host-context(.dark) .zen-palette-panel {
        background-color: color-mix(in oklab, var(--md-sys-color-surface-container) 95%, transparent);
      }

      /* Solid M3 surface + trigger-originated container expand for mobile menu */
      @media (max-width: 767px) {
        .nav-pill-track {
          display: none;
          position: absolute;
          inset-inline: 0;
          inset-block-start: calc(100% + 0.5rem);
          padding: 0.75rem;
          border-radius: var(--md-sys-shape-corner-extra-large, 28px);
          background-color: var(--md-sys-color-surface-container-lowest);
          border: 1px solid var(--md-sys-color-outline-variant);
          box-shadow: var(--md-sys-elevation-level4);
          transform-origin: calc(100% - 1.25rem) -0.75rem;
        }

        :host-context(.dark) .nav-pill-track {
          background-color: var(--md-sys-color-surface-container-high);
        }

        .nav-pill-track.mobile-sheet-open,
        .nav-pill-track.mobile-sheet-closing {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
      }

      @media (max-width: 767px) and (prefers-reduced-motion: no-preference) {
        .nav-pill-track.mobile-sheet-open,
        .nav-pill-track.mobile-sheet-closing {
          transition:
            transform 320ms
              var(--md-sys-motion-easing-emphasized-decelerate, cubic-bezier(0.05, 0.7, 0.1, 1)),
            opacity 200ms var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }

        .nav-pill-track.mobile-sheet-open {
          opacity: 1;
          transform: scale(1) translateY(0);
        }

        @starting-style {
          .nav-pill-track.mobile-sheet-open {
            opacity: 0;
            transform: scale(0.86) translateY(-10px);
          }
        }

        .nav-pill-track.mobile-sheet-closing {
          opacity: 0;
          transform: scale(0.9) translateY(-8px);
          pointer-events: none;
          transition-duration: 180ms, 160ms;
          transition-timing-function:
            var(--md-sys-motion-easing-emphasized-accelerate, cubic-bezier(0.3, 0, 0.8, 0.15)),
            linear;
        }

        .nav-pill-track.mobile-sheet-open .nav-item {
          animation: mobileNavItemIn 260ms
            var(--md-sys-motion-easing-emphasized-decelerate, cubic-bezier(0.05, 0.7, 0.1, 1))
            calc(45ms + var(--nav-item-idx, 0) * 28ms) both;
        }

        .nav-pill-track.mobile-sheet-closing .nav-item {
          opacity: 0;
          transition: opacity 100ms linear;
        }
      }

      @keyframes mobileNavItemIn {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* Palette popover positioning with CSS Anchor Positioning + viewport fallback */
      .zen-palette-panel:not([popover]) {
        position: absolute;
        inset-block-start: calc(100% + 0.5rem);
        inset-inline-end: 0;
      }

      @supports (position-area: block-end) {
        .zen-palette-panel[popover] {
          inset: auto;
          margin: 0;
          margin-block-start: 0.5rem;
          position-area: block-end span-inline-start;
          position-try-fallbacks: flip-block, flip-inline, flip-block flip-inline;
        }
      }

      @supports not (position-area: block-end) {
        .zen-palette-panel[popover] {
          position: fixed;
          inset: auto;
          margin: 0;
        }
      }

      @media (prefers-reduced-motion: no-preference) {
        .zen-palette-panel[popover] {
          transform-origin: top right;
          transition:
            opacity 150ms cubic-bezier(0.2, 0, 0, 1),
            transform 220ms cubic-bezier(0.05, 0.7, 0.1, 1),
            display 150ms,
            overlay 150ms;
          transition-behavior: allow-discrete;
        }

        .zen-palette-panel[popover]:not(:is(:popover-open, .\\:popover-open)) {
          opacity: 0;
          transform: scale(0.94) translateY(-4px);
        }

        @starting-style {
          .zen-palette-panel[popover]:is(:popover-open, .\\:popover-open) {
            opacity: 0;
            transform: scale(0.94) translateY(-4px);
          }
        }
      }

      /* Sliding M3 active indicator capsule on desktop (md+) */
      @media (min-width: 768px) {
        .nav-pill-track {
          position: relative;
        }

        .nav-pill-track::before {
          content: '';
          position: absolute;
          inset-block: 0;
          inset-inline-start: 0;
          width: var(--nav-pill-w, 0px);
          transform: translate3d(var(--nav-pill-x, 0px), 0, 0);
          border-radius: var(--md-sys-shape-corner-full, 9999px);
          background-color: var(--md-sys-color-primary-container);
          opacity: 0;
          pointer-events: none;
          z-index: 0;
        }

        .nav-pill-track.nav-pill-ready::before {
          opacity: 1;
        }

        .nav-pill-track.nav-pill-ready .nav-pill--active {
          background-color: transparent;
        }
      }

      @media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
        .nav-pill-track.nav-pill-animate::before {
          transition:
            transform 380ms var(--md-sys-motion-easing-emphasized, cubic-bezier(0.2, 0, 0, 1)),
            width 380ms var(--md-sys-motion-easing-emphasized, cubic-bezier(0.2, 0, 0, 1)),
            opacity 180ms var(--md-sys-motion-easing-standard, cubic-bezier(0.2, 0, 0, 1));
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .topbar-capsule,
        .nav-pill-track::before {
          transition: none;
        }
      }

      @media (forced-colors: active) {
        .nav-pill[aria-current='page'],
        .nav-pill[aria-current='location'] {
          border: 2px solid Highlight;
        }
      }
    `,
  ],
})
export class TopbarComponent implements AfterViewInit, OnDestroy {
  navigation = NAVIGATION;
  isScrolled = signal(false);
  mobileOpen = signal(false);
  mobileClosing = signal(false);
  paletteOpen = signal(false);
  activeRoute = signal<string>('/');
  activeFragment = signal<HomeAnchor | null>(null);
  navPillX = signal<string>('0px');
  navPillW = signal<string>('0px');
  navPillReady = signal(false);
  navPillAnimate = signal(false);

  theme = inject(ThemeService);
  i18n = inject(TranslateService);
  private gsap = inject(GsapService);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  @ViewChild('topbarCapsule') private topbarCapsuleRef?: ElementRef<HTMLElement>;
  @ViewChild('navList') private navListRef?: ElementRef<HTMLUListElement>;
  @ViewChild('paletteTrigger') private paletteTriggerRef?: ElementRef<HTMLButtonElement>;
  @ViewChild('palettePanel') private palettePanelRef?: ElementRef<HTMLElement>;

  readonly supportsPopover =
    typeof HTMLElement !== 'undefined' && 'popover' in HTMLElement.prototype;

  readonly activeSwatch = computed(() => {
    const id = this.theme.paletteId();
    return this.theme.palettes.find((p) => p.id === id)?.swatch ?? this.theme.palettes[0].swatch;
  });

  private routerSub?: Subscription;
  private navResizeObserver?: ResizeObserver;
  private rafPending = false;
  private pillRafId = 0;
  private pillAnimateTimer: ReturnType<typeof setTimeout> | null = null;
  private mobileCloseTimer: ReturnType<typeof setTimeout> | null = null;
  private clickLockUntil = 0;

  private onScrollHandler = () => {
    this.isScrolled.set(window.scrollY > 16);
    if (this.rafPending) return;
    this.rafPending = true;
    requestAnimationFrame(() => {
      this.rafPending = false;
      this.updateActiveSection();
    });
  };

  private onKeydownHandler = (event: KeyboardEvent) => {
    if (event.key !== 'Escape') return;
    if (this.mobileOpen()) {
      this.closeMobile();
    }
    if (!this.supportsPopover && this.paletteOpen()) {
      this.paletteOpen.set(false);
    }
  };

  private onPointerDownHandler = (event: PointerEvent) => {
    const target = event.target as Node | null;
    if (!target) return;

    if (this.mobileOpen() && !this.topbarCapsuleRef?.nativeElement.contains(target)) {
      this.closeMobile();
    }

    if (!this.supportsPopover && this.paletteOpen()) {
      const triggerEl = this.paletteTriggerRef?.nativeElement;
      const panelEl = this.palettePanelRef?.nativeElement;
      if (!triggerEl?.contains(target) && !panelEl?.contains(target)) {
        this.paletteOpen.set(false);
      }
    }
  };

  constructor() {
    this.syncRouteState(this.router.url);

    effect(() => {
      this.activeRoute();
      this.activeFragment();
      this.i18n.lang();
      this.schedulePillSync();
    });

    this.routerSub = this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.syncRouteState(event.urlAfterRedirects);
        if (isPlatformBrowser(this.platformId)) {
          setTimeout(() => this.updateActiveSection(), 60);
        }
      }
    });

    if (isPlatformBrowser(this.platformId)) {
      this.isScrolled.set(window.scrollY > 16);
      this.updateActiveSection();
      window.addEventListener('scroll', this.onScrollHandler, { passive: true });
      document.addEventListener('keydown', this.onKeydownHandler);
      document.addEventListener('pointerdown', this.onPointerDownHandler);
    }
  }

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;

    const list = this.navListRef?.nativeElement;
    if (list && typeof ResizeObserver !== 'undefined') {
      this.navResizeObserver = new ResizeObserver(() => this.schedulePillSync());
      this.navResizeObserver.observe(list);
    }

    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => this.schedulePillSync());
    }
    this.schedulePillSync();
  }

  ngOnDestroy() {
    this.routerSub?.unsubscribe();
    this.navResizeObserver?.disconnect();
    if (this.pillRafId) cancelAnimationFrame(this.pillRafId);
    if (this.pillAnimateTimer) clearTimeout(this.pillAnimateTimer);
    if (this.mobileCloseTimer) clearTimeout(this.mobileCloseTimer);
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.onScrollHandler);
      document.removeEventListener('keydown', this.onKeydownHandler);
      document.removeEventListener('pointerdown', this.onPointerDownHandler);
    }
  }

  isItemActive(item: NavItem): boolean {
    if (item.type === 'route') {
      return this.activeRoute().startsWith(item.href);
    }
    return !this.activeRoute().startsWith('/blog') && this.activeFragment() === item.fragment;
  }

  toggleMobile() {
    if (this.mobileOpen()) {
      this.closeMobile();
      return;
    }
    if (this.mobileCloseTimer) {
      clearTimeout(this.mobileCloseTimer);
      this.mobileCloseTimer = null;
    }
    this.mobileClosing.set(false);
    if (!this.supportsPopover) {
      this.paletteOpen.set(false);
    }
    this.mobileOpen.set(true);
  }

  closeMobile() {
    if (!this.mobileOpen()) return;
    this.mobileOpen.set(false);

    if (!isPlatformBrowser(this.platformId) || prefersReducedMotion()) {
      this.mobileClosing.set(false);
      return;
    }

    this.mobileClosing.set(true);
    if (this.mobileCloseTimer) clearTimeout(this.mobileCloseTimer);
    this.mobileCloseTimer = setTimeout(() => {
      this.mobileClosing.set(false);
      this.mobileCloseTimer = null;
    }, 185);
  }

  onPaletteTriggerClick() {
    this.closeMobile();
    // Native popovertarget toggles the top-layer panel automatically
    if (this.supportsPopover) return;
    this.paletteOpen.update((v) => !v);
  }

  onPopoverToggle(event: Event) {
    const toggleEvent = event as Event & { newState?: string };
    const isOpen = toggleEvent.newState === 'open';
    this.paletteOpen.set(isOpen);
    if (isOpen) {
      this.positionFallbackPopover();
    }
  }

  selectPalette(id: ZenPaletteId, event: MouseEvent) {
    this.theme.setPalette(id, event);
  }

  navPillClass(active: boolean): string {
    const base =
      'nav-pill focus-ring-m3 relative z-10 inline-flex items-center justify-between md:justify-center gap-2 w-full md:w-auto px-3.5 min-h-11 py-2.5 md:min-h-0 md:py-1.5 rounded-m3-full text-sm transition-[background-color,color,transform] duration-200 active:scale-[0.97] whitespace-nowrap no-underline';
    return active
      ? `${base} nav-pill--active bg-primary-box text-on-primary-box font-semibold`
      : `${base} text-muted hover:text-main hover:bg-surface-box font-medium`;
  }

  private schedulePillSync() {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.pillRafId) cancelAnimationFrame(this.pillRafId);
    this.pillRafId = requestAnimationFrame(() => {
      this.pillRafId = 0;
      this.syncNavPill();
    });
  }

  private syncNavPill() {
    const list = this.navListRef?.nativeElement;
    if (!list || window.innerWidth < 768) {
      this.navPillReady.set(false);
      this.navPillAnimate.set(false);
      return;
    }

    const activeLink = list.querySelector<HTMLElement>('a[aria-current]');
    if (!activeLink) {
      this.navPillReady.set(false);
      this.navPillAnimate.set(false);
      return;
    }

    const listRect = list.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (linkRect.width <= 0) return;

    const nextX = Math.round((linkRect.left - listRect.left) * 10) / 10;
    const nextW = Math.round(linkRect.width * 10) / 10;
    const wasReady = this.navPillReady();

    this.navPillX.set(`${nextX}px`);
    this.navPillW.set(`${nextW}px`);
    this.navPillReady.set(true);

    if (!wasReady) {
      this.navPillAnimate.set(false);
      if (this.pillAnimateTimer) clearTimeout(this.pillAnimateTimer);
      // Enable glide transitions on the next frame so initial appearance snaps cleanly onto the active item
      this.pillAnimateTimer = setTimeout(() => {
        if (this.navPillReady()) {
          this.navPillAnimate.set(true);
        }
      }, 20);
    }
  }

  onAnchorClick(event: Event, item: NavItem) {
    this.closeMobile();
    if (!item.fragment) return;
    event.preventDefault();

    const fragment = item.fragment as HomeAnchor;
    this.activeFragment.set(fragment);
    this.clickLockUntil = Date.now() + 950;

    const currentPath = (this.router.url.split('#')[0] || '/').split('?')[0];
    const isHome = currentPath === '/' || currentPath === '';
    if (isHome) {
      try {
        history.replaceState(null, '', `/#${fragment}`);
      } catch {
        // Ignore restricted history state contexts
      }
      this.gsap.scrollTo(`#${fragment}`, {
        offset: 88,
        onComplete: () => {
          this.clickLockUntil = 0;
          this.updateActiveSection();
        },
        onInterrupt: () => {
          this.clickLockUntil = 0;
          this.updateActiveSection();
        },
      });
    } else {
      this.router.navigate(['/'], { fragment });
    }
  }

  private positionFallbackPopover() {
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof CSS !== 'undefined' && CSS.supports?.('position-area', 'block-end')) return;

    const trigger = this.paletteTriggerRef?.nativeElement;
    const panel = this.palettePanelRef?.nativeElement;
    if (!trigger || !panel) return;

    const triggerRect = trigger.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    const panelWidth = panelRect.width || 236;
    const panelHeight = panelRect.height || 140;

    const fitsBelow = triggerRect.bottom + 8 + panelHeight <= window.innerHeight - 12;
    const top = fitsBelow
      ? triggerRect.bottom + 8
      : Math.max(12, triggerRect.top - panelHeight - 8);
    const left = Math.min(
      Math.max(12, triggerRect.right - panelWidth),
      window.innerWidth - panelWidth - 12,
    );

    panel.style.top = `${Math.round(top)}px`;
    panel.style.left = `${Math.round(left)}px`;
  }

  private syncRouteState(rawUrl: string) {
    const [path, fragment] = rawUrl.split('#');
    this.activeRoute.set(path || '/');
    if ((path || '/').startsWith('/blog')) {
      this.activeFragment.set(null);
      return;
    }
    if (fragment && (HOME_ANCHORS as readonly string[]).includes(fragment)) {
      this.activeFragment.set(fragment as HomeAnchor);
      this.clickLockUntil = Date.now() + 950;
    }
  }

  private updateActiveSection() {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.activeRoute().startsWith('/blog')) return;
    if (Date.now() < this.clickLockUntil) return;

    // Clear active section highlight at the top of the Hero and reset lingering section hash on scroll-up
    if (window.scrollY < 80) {
      if (this.activeFragment() !== null) {
        this.activeFragment.set(null);
        if (window.location.hash && window.location.pathname === '/') {
          try {
            history.replaceState(null, '', '/');
          } catch {
            // Ignore restricted history state contexts
          }
        }
      }
      return;
    }

    // Highlight Contacto immediately near page bottom
    const docEl = document.documentElement;
    if (docEl.scrollHeight > 0 && window.scrollY + window.innerHeight >= docEl.scrollHeight - 48) {
      if (document.getElementById('contact-form')) {
        this.activeFragment.set('contact-form');
        return;
      }
    }

    // Account for py-16/md:py-24 section padding so visible headings trigger the active pill
    const activationLine = Math.min(420, Math.max(260, Math.round(window.innerHeight * 0.42)));
    for (let i = HOME_ANCHORS.length - 1; i >= 0; i--) {
      const id = HOME_ANCHORS[i];
      const section = document.getElementById(id);
      if (!section) continue;
      if (section.getBoundingClientRect().top <= activationLine) {
        this.activeFragment.set(id);
        return;
      }
    }

    this.activeFragment.set(null);
  }
}
