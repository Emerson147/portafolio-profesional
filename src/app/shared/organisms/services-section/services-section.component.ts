import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '../../../core/services/translate.service';
import { ContactService } from '../../../core/services/contact.service';
import { GsapService } from '../../../core/services/gsap.service';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

const SOLUTION_ICONS: MaterialIconName[] = ['deployed_code', 'palette', 'architecture'];

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [CommonModule, IconComponent, SectionHeaderComponent],
  template: `
    <section id="services" class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          index="05"
          [kicker]="i18n.t().services.kicker"
          [title]="i18n.t().services.title"
          [subtitle]="i18n.t().services.subtitle"
        />

        <!-- 3 Outcome-Driven Solutions Bridging Directly Into Contact -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          @for (item of localizedSolutions(); track item.title; let i = $index) {
            <article
              class="card-tonal rounded-[28px] p-5 sm:p-8 flex flex-col justify-between gap-6 group min-w-0"
            >
              <div class="space-y-5">
                <!-- Index + Category Icon -->
                <div class="flex items-center justify-between gap-3">
                  <div
                    class="w-11 h-11 rounded-[14px] bg-surface text-primary flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-primary-box group-hover:text-on-primary-box"
                    aria-hidden="true"
                  >
                    <app-icon [name]="item.icon" [size]="21" [hoverFill]="true" />
                  </div>

                  <span class="font-mono text-label-md text-muted tabular-nums">
                    {{ (i + 1).toString().padStart(2, '0') }}
                  </span>
                </div>

                <!-- Audience Pill + Title + Problem Summary -->
                <div>
                  <p class="font-mono text-[12px] text-primary font-semibold mb-1.5">
                    {{ i18n.t().services.audience_label }}: {{ item.audience }}
                  </p>
                  <h3
                    class="text-title-lg-emphasized text-main group-hover:text-primary transition-colors duration-200"
                  >
                    {{ item.title }}
                  </h3>
                  <p class="text-body-md text-muted leading-relaxed mt-2.5">
                    {{ item.description }}
                  </p>
                </div>
              </div>

              <!-- Anchored Deliverables + Action Bridge into #contact-form -->
              <div class="space-y-5">
                <div class="rounded-[18px] bg-surface/85 p-4 sm:p-5 space-y-2.5">
                  <p class="font-mono text-[11.5px] text-muted">
                    {{ i18n.t().services.outcomes_label }}
                  </p>
                  <ul class="space-y-2 list-none m-0 p-0">
                    @for (outcome of item.outcomes; track outcome) {
                      <li class="flex items-start gap-2.5 text-[13.5px] text-main/90 leading-snug">
                        <app-icon
                          name="check"
                          [size]="16"
                          class="text-primary shrink-0 mt-0.5"
                        />
                        <span>{{ outcome }}</span>
                      </li>
                    }
                  </ul>
                </div>

                <button
                  type="button"
                  (click)="consultSolution(item.inquirySubject)"
                  class="focus-ring-m3 w-full inline-flex items-center justify-between gap-3 pt-4 border-t border-outline-sub/50 font-mono text-label-md font-semibold text-primary cursor-pointer text-left transition-colors duration-200 hover:text-main"
                >
                  <span>{{ i18n.t().services.cta_label }}</span>
                  <app-icon
                    name="arrowUpRight"
                    [size]="16"
                    class="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </div>
            </article>
          }
        </div>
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
export class ServicesSectionComponent {
  private contactSvc = inject(ContactService);
  private gsapSvc = inject(GsapService);
  i18n = inject(TranslateService);

  localizedSolutions = computed(() =>
    this.i18n.t().services.items.map((item, idx) => ({
      ...item,
      icon: SOLUTION_ICONS[idx] ?? 'architecture',
    })),
  );

  consultSolution(subject: string) {
    this.contactSvc.prefillSubject(subject);
    this.gsapSvc.scrollTo('#contact-form', 80);
  }
}
