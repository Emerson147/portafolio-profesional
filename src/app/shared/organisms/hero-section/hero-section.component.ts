import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../atoms/button/button.component';
import { CodeSnippetComponent } from '../../molecules/code-snippet/code-snippet.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { GsapService } from '../../../core/services/gsap.service';
import { TranslateService } from '../../../core/services/translate.service';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule, ButtonComponent, CodeSnippetComponent, IconComponent],
  template: `
    <section class="pt-10 pb-12 md:pt-16 md:pb-14 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <!-- Open Editorial Stage (directly on the mineral canvas — no box) -->
          <div class="lg:col-span-6 space-y-6">
            <h1
              class="hero-enter text-[clamp(2.5rem,5.2vw,4.25rem)] font-extrabold tracking-[-0.04em] leading-[1.02] text-main text-balance"
            >
              {{ i18n.t().hero.headline }}
            </h1>

            <p class="hero-enter hero-enter-delay text-body-lg text-muted max-w-[46ch] leading-relaxed">
              {{ i18n.t().hero.subtitle }}
            </p>

            <div class="hero-enter hero-enter-delay pt-2 flex flex-wrap items-center gap-6">
              <app-button
                variant="primary"
                href="#projects"
                [showArrow]="true"
                (click)="scrollTo($event, '#projects')"
              >
                {{ i18n.t().hero.cta_projects }}
              </app-button>

              <a
                href="#contact-form"
                (click)="scrollTo($event, '#contact-form')"
                class="focus-ring-m3 inline-flex items-center gap-1.5 text-label-lg-emphasized text-main hover:text-primary underline underline-offset-4 decoration-outline hover:decoration-primary transition-colors duration-200 py-2"
              >
                {{ i18n.t().hero.cta_contact }}
                <app-icon name="arrowRight" [size]="15" />
              </a>
            </div>
          </div>

          <!-- Calm Live Workbench -->
          <div class="lg:col-span-6 hero-enter hero-enter-delay">
            <app-code-snippet />
          </div>
        </div>

        <hr class="mt-12 md:mt-16 border-0 border-t border-outline-sub/60" />
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class HeroSectionComponent {
  private gsapSvc = inject(GsapService);
  i18n = inject(TranslateService);

  scrollTo(event: Event, target: string) {
    event.preventDefault();
    this.gsapSvc.scrollTo(target, 80);
  }
}
