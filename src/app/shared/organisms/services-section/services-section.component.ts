import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '../../../core/services/translate.service';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

interface ServiceBase {
  icon: MaterialIconName;
  features: string[];
}

@Component({
  selector: 'app-services-section',
  standalone: true,
  imports: [CommonModule, IconComponent, SectionHeaderComponent],
  template: `
    <section id="services" class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          [title]="i18n.t().services.title"
          [subtitle]="i18n.t().services.subtitle"
        />

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (service of localizedServices(); track service.title) {
            <div class="rounded-[28px] bg-surface-low p-7 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div
                  class="w-11 h-11 rounded-m3-md bg-primary-box text-on-primary-box flex items-center justify-center mb-5"
                  aria-hidden="true"
                >
                  <app-icon [name]="service.icon" [size]="21" />
                </div>

                <h3 class="text-title-lg-emphasized text-main mb-2">
                  {{ service.title }}
                </h3>

                <p class="text-body-md text-muted leading-relaxed">
                  {{ service.description }}
                </p>
              </div>

              <p class="font-mono text-label-md text-muted pt-4 border-t border-outline-sub/55">
                {{ service.features.join(' · ') }}
              </p>
            </div>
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
  i18n = inject(TranslateService);

  private baseServices: ServiceBase[] = [
    { icon: 'dns', features: ['Spring Boot 3.5', 'REST / JSON', 'JWT Auth', 'OpenAPI'] },
    { icon: 'web', features: ['Angular 21+', 'Signals', 'Tailwind CSS', 'M3 Expressive'] },
    { icon: 'hub', features: ['Hexagonal Arch', 'Clean Arch', 'SOLID', 'DDD'] },
    { icon: 'database', features: ['PostgreSQL', 'SQL Server', 'JPA / Hibernate', 'Migrations'] },
    { icon: 'rocket_launch', features: ['Docker', 'GitHub Actions', 'CI/CD', 'Linux'] },
    { icon: 'engineering', features: ['Code Review', 'Refactoring', 'JUnit 5', 'Vitest'] },
  ];

  localizedServices = computed(() => {
    const items = this.i18n.t().services.items;
    return this.baseServices.map((svc, idx) => ({
      ...svc,
      title: items[idx]?.title ?? '',
      description: items[idx]?.description ?? '',
    }));
  });
}
