import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TranslateService } from '../../../core/services/translate.service';
import { GsapService } from '../../../core/services/gsap.service';
import { IconComponent } from '../../atoms/icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <footer
      id="site-footer"
      class="bg-surface border-t border-outline-sub/60 py-14 px-6 relative"
    >
      <div class="max-w-6xl mx-auto flex flex-col gap-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div class="max-w-lg">
            <h2 class="text-headline-md-emphasized text-main tracking-tight">
              {{ i18n.t().footer.headline }}
            </h2>
            <p class="text-body-md text-muted mt-2 leading-relaxed">
              {{ i18n.t().footer.subtitle }}
            </p>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              (click)="goToSection($event, 'projects')"
              class="focus-ring-m3 font-mono text-label-md text-muted hover:text-main px-3 py-2 rounded-[10px] transition-colors duration-200 no-underline"
            >
              {{ i18n.t().footer.nav_projects }}
            </a>
            <a
              routerLink="/blog"
              class="focus-ring-m3 font-mono text-label-md text-muted hover:text-main px-3 py-2 rounded-[10px] transition-colors duration-200 no-underline"
            >
              {{ i18n.t().footer.nav_garden }}
            </a>

            <span class="h-4 w-px bg-outline-sub/70 hidden sm:inline-block" aria-hidden="true"></span>

            <ul
              class="flex items-center gap-1.5 list-none m-0 p-0"
              [attr.aria-label]="i18n.t().footer.social_aria"
            >
              <li>
                <a
                  href="https://www.linkedin.com/in/migattedev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface-low hover:bg-surface-box flex items-center justify-center text-muted hover:text-primary transition-colors duration-200"
                >
                  <app-icon name="linkedin" [size]="16" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/Emerson147"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface-low hover:bg-surface-box flex items-center justify-center text-muted hover:text-primary transition-colors duration-200"
                >
                  <app-icon name="github" [size]="16" />
                </a>
              </li>
            </ul>

            <button
              type="button"
              (click)="scrollToTop()"
              class="btn-m3 btn-m3-tonal focus-ring-m3 !min-h-9 !px-4 !py-1.5 font-mono text-label-md"
            >
              <span>{{ i18n.t().footer.back_to_top }}</span>
              <app-icon name="arrowUpward" [size]="15" />
            </button>
          </div>
        </div>

        <div
          class="pt-6 border-t border-outline-sub/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 font-mono text-label-sm text-muted"
        >
          <p>© 2026 MigatteDev · {{ i18n.t().footer.rights }}</p>
          <p>{{ i18n.t().footer.built_with }}</p>
        </div>
      </div>
    </footer>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class FooterComponent {
  private router = inject(Router);
  private gsap = inject(GsapService);
  i18n = inject(TranslateService);

  goToSection(event: Event, fragment: string) {
    event.preventDefault();
    const isHome = this.router.url === '/' || this.router.url.startsWith('/#');
    if (isHome) {
      this.gsap.scrollTo(`#${fragment}`, 80);
    } else {
      this.router.navigate(['/'], { fragment });
    }
  }

  scrollToTop() {
    this.gsap.scrollTo(0);
  }
}
