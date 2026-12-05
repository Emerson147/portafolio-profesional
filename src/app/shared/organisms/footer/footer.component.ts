import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '../../../core/services/translate.service';
import { IconComponent } from '../../atoms/icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, IconComponent],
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

          <ul
            class="flex items-center gap-2 list-none m-0 p-0"
            [attr.aria-label]="i18n.t().footer.social_aria"
          >
            <li>
              <a
                href="https://www.linkedin.com/in/migattedev"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                class="state-layer focus-ring-m3 w-11 h-11 rounded-m3-full bg-surface-low hover:bg-surface-box flex items-center justify-center text-muted hover:text-primary transition-colors duration-200"
              >
                <app-icon name="linkedin" [size]="18" />
              </a>
            </li>
            <li>
              <a
                href="https://github.com/Emerson147"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                class="state-layer focus-ring-m3 w-11 h-11 rounded-m3-full bg-surface-low hover:bg-surface-box flex items-center justify-center text-muted hover:text-primary transition-colors duration-200"
              >
                <app-icon name="github" [size]="18" />
              </a>
            </li>
            <li>
              <a
                href="mailto:emersontec147@gmail.com"
                aria-label="Email"
                class="state-layer focus-ring-m3 w-11 h-11 rounded-m3-full bg-surface-low hover:bg-surface-box flex items-center justify-center text-muted hover:text-primary transition-colors duration-200"
              >
                <app-icon name="mail" [size]="19" />
              </a>
            </li>
          </ul>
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
  i18n = inject(TranslateService);
}
