import { Component, signal, inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { LogoComponent } from '../../atoms/logo/logo.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { NAVIGATION, NavItem } from '../../../core/data/navigation.data';
import { GsapService } from '../../../core/services/gsap.service';
import { ThemeService } from '../../../core/services/theme.service';
import { TranslateService } from '../../../core/services/translate.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LogoComponent, IconComponent],
  template: `
    <a href="#main-content" class="skip-link">
      {{ i18n.t().nav.skip_to_content }}
    </a>

    <header
      class="w-full transition-colors duration-200 border-b"
      [class.bg-surface/90]="isScrolled() || mobileOpen()"
      [class.backdrop-blur-md]="isScrolled() || mobileOpen()"
      [class.border-outline-sub/70]="isScrolled() || mobileOpen()"
      [class.bg-transparent]="!isScrolled() && !mobileOpen()"
      [class.border-transparent]="!isScrolled() && !mobileOpen()"
    >
      <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <app-logo />

        <!-- Desktop navigation (clean single-line architectural bar) -->
        <nav
          [attr.aria-label]="i18n.t().nav.main_aria"
          class="hidden md:flex items-center gap-6"
        >
          @for (item of navigation; track item.labelKey) {
            @if (item.type === 'route') {
              <a
                [routerLink]="item.href"
                routerLinkActive="nav-link-active text-main font-semibold"
                ariaCurrentWhenActive="page"
                class="nav-link focus-ring-m3 relative inline-flex items-center py-2 px-1 text-sm font-medium text-muted hover:text-main transition-colors duration-200 whitespace-nowrap"
              >
                {{ i18n.t().nav[item.labelKey] }}
              </a>
            } @else {
              <a
                [routerLink]="['/']"
                [fragment]="item.fragment"
                (click)="onAnchorClick($event, item)"
                class="nav-link focus-ring-m3 relative inline-flex items-center py-2 px-1 text-sm font-medium text-muted hover:text-main transition-colors duration-200 whitespace-nowrap"
              >
                {{ i18n.t().nav[item.labelKey] }}
              </a>
            }
          }
        </nav>

        <!-- Utility controls -->
        <div class="flex items-center gap-1">
          <span class="hidden md:block h-4 w-px bg-outline-sub/80 mr-2" aria-hidden="true"></span>

          <button
            type="button"
            (click)="i18n.toggle()"
            class="state-layer focus-ring-m3 min-h-10 min-w-10 px-2.5 rounded-m3-full font-mono text-[13px] font-medium text-muted hover:text-main hover:bg-surface-box/70 transition-colors duration-200 cursor-pointer"
            [attr.aria-label]="
              i18n.lang() === 'es' ? 'EN — Switch to English' : 'ES — Cambiar a Español'
            "
          >
            {{ i18n.lang() === 'es' ? 'EN' : 'ES' }}
          </button>

          <button
            type="button"
            (click)="theme.toggle($event)"
            class="state-layer focus-ring-m3 min-h-10 min-w-10 rounded-m3-full flex items-center justify-center text-muted hover:text-main hover:bg-surface-box/70 transition-colors duration-200 cursor-pointer"
            [attr.aria-label]="
              theme.isDark() ? i18n.t().nav.theme_to_light : i18n.t().nav.theme_to_dark
            "
          >
            <app-icon [name]="theme.isDark() ? 'light_mode' : 'dark_mode'" [size]="19" />
          </button>

          <button
            type="button"
            (click)="toggleMobile()"
            class="md:hidden state-layer focus-ring-m3 min-h-10 min-w-10 rounded-m3-full flex items-center justify-center text-muted hover:text-main hover:bg-surface-box/70 transition-colors duration-200 cursor-pointer"
            [attr.aria-expanded]="mobileOpen()"
            aria-controls="mobile-nav-menu"
            [attr.aria-label]="
              mobileOpen() ? i18n.t().nav.menu_close : i18n.t().nav.menu_open
            "
          >
            <app-icon [name]="mobileOpen() ? 'x' : 'menu'" [size]="18" />
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      @if (mobileOpen()) {
        <nav
          id="mobile-nav-menu"
          [attr.aria-label]="i18n.t().nav.main_aria"
          class="md:hidden border-t border-outline-sub bg-surface px-6 py-4 flex flex-col gap-1"
        >
          @for (item of navigation; track item.labelKey) {
            @if (item.type === 'route') {
              <a
                [routerLink]="item.href"
                routerLinkActive="text-primary font-semibold"
                ariaCurrentWhenActive="page"
                (click)="closeMobile()"
                class="state-layer focus-ring-m3 flex items-center justify-between min-h-11 px-3 rounded-m3-md text-body-md-emphasized text-main"
              >
                <span>{{ i18n.t().nav[item.labelKey] }}</span>
              </a>
            } @else {
              <a
                [routerLink]="['/']"
                [fragment]="item.fragment"
                (click)="onAnchorClick($event, item); closeMobile()"
                class="state-layer focus-ring-m3 flex items-center justify-between min-h-11 px-3 rounded-m3-md text-body-md-emphasized text-main"
              >
                <span>{{ i18n.t().nav[item.labelKey] }}</span>
              </a>
            }
          }
        </nav>
      }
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

      .nav-link-active::after,
      .nav-link[aria-current='page']::after {
        content: '';
        position: absolute;
        inset-inline: 0.25rem;
        inset-block-end: 0.25rem;
        height: 2px;
        border-radius: 9999px;
        background-color: var(--md-sys-color-primary);
      }
    `,
  ],
})
export class TopbarComponent implements OnDestroy {
  navigation = NAVIGATION;
  isScrolled = signal(false);
  mobileOpen = signal(false);

  theme = inject(ThemeService);
  i18n = inject(TranslateService);
  private gsap = inject(GsapService);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  private onScrollHandler = () => {
    this.isScrolled.set(window.scrollY > 12);
  };

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.onScrollHandler();
      window.addEventListener('scroll', this.onScrollHandler, { passive: true });
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.onScrollHandler);
    }
  }

  toggleMobile() {
    this.mobileOpen.update((v) => !v);
  }

  closeMobile() {
    this.mobileOpen.set(false);
  }

  onAnchorClick(event: Event, item: NavItem) {
    if (!item.fragment) return;
    const isHome = this.router.url === '/' || this.router.url.startsWith('/#');
    if (isHome) {
      event.preventDefault();
      this.gsap.scrollTo(`#${item.fragment}`, 80);
    }
  }
}
