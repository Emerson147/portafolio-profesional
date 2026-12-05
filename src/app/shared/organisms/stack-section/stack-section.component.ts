import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '../../../core/services/translate.service';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

interface TechItem {
  name: string;
  years?: number;
  icon: MaterialIconName;
}

interface TechCategoryBase {
  icon: MaterialIconName;
  items: TechItem[];
}

@Component({
  selector: 'app-stack-section',
  standalone: true,
  imports: [CommonModule, IconComponent, SectionHeaderComponent],
  template: `
    <section id="stack" class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          [title]="i18n.t().stack.title"
          [subtitle]="i18n.t().stack.subtitle"
        />

        <!-- M3 Borderless Tonal Grid 2x2 -->
        <div class="grid md:grid-cols-2 gap-6">
          @for (category of localizedCategories(); track category.title) {
            <div class="rounded-[28px] bg-surface-low p-7 sm:p-8">
              <div class="flex items-center gap-3.5 pb-5 mb-5 border-b border-outline-sub/55">
                <div
                  class="w-11 h-11 rounded-m3-md bg-primary-box text-on-primary-box flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <app-icon [name]="category.icon" [size]="21" />
                </div>
                <div>
                  <h3 class="text-title-lg-emphasized text-main">
                    {{ category.title }}
                  </h3>
                  <p class="font-mono text-label-md text-muted">
                    {{ category.subtitle }}
                  </p>
                </div>
              </div>

              <ul class="space-y-3 list-none m-0 p-0">
                @for (item of category.items; track item.name) {
                  <li class="flex items-center justify-between gap-4 py-1">
                    <div class="flex items-center gap-3 min-w-0">
                      <app-icon [name]="item.icon" [size]="18" class="text-primary shrink-0" />
                      <span class="text-body-md font-medium text-main truncate">
                        {{ item.name }}
                      </span>
                    </div>
                    @if (item.years) {
                      <span class="font-mono text-label-md text-muted tabular-nums shrink-0">
                        {{ item.years }}
                        {{
                          item.years === 1
                            ? i18n.t().stack.year_singular
                            : i18n.t().stack.year_plural
                        }}
                      </span>
                    }
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <!-- Core stack footer strip -->
        <div
          class="mt-10 pt-8 border-t border-outline-sub/60 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <span class="font-mono text-label-md text-muted">
            {{ i18n.t().stack.main_stack }}:
          </span>
          @for (tech of featuredTechs; track tech.name) {
            <span class="inline-flex items-center gap-2 font-mono text-body-md text-main">
              <app-icon [name]="tech.icon" [size]="17" class="text-primary shrink-0" />
              {{ tech.name }}
            </span>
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
export class StackSectionComponent {
  i18n = inject(TranslateService);

  private baseCategories: TechCategoryBase[] = [
    {
      icon: 'dns',
      items: [
        { name: 'Java 21', years: 2, icon: 'code2' },
        { name: 'Spring Boot 3.5', years: 2, icon: 'api' },
        { name: 'PostgreSQL 16', years: 2, icon: 'database' },
        { name: 'JUnit 5 / Mockito', years: 1, icon: 'science' },
      ],
    },
    {
      icon: 'web',
      items: [
        { name: 'Angular 21/22 (Signals)', years: 2, icon: 'layers' },
        { name: 'Tailwind CSS 4', years: 2, icon: 'palette' },
        { name: 'Design Systems (M3 / OKLCH)', years: 1, icon: 'auto_awesome' },
        { name: 'Vitest', years: 1, icon: 'verified' },
      ],
    },
    {
      icon: 'deployed_code',
      items: [
        { name: 'Git / GitHub', years: 2, icon: 'gitBranch' },
        { name: 'Linux', years: 2, icon: 'terminal' },
        { name: 'Postman / Bruno', years: 2, icon: 'speed' },
        { name: 'Docker Compose', years: 1, icon: 'cloud' },
      ],
    },
    {
      icon: 'architecture',
      items: [
        { name: 'Scrum / Agile', years: 2, icon: 'schedule' },
        { name: 'Hexagonal Architecture & DDD', years: 1, icon: 'hub' },
        { name: 'REST & JWT Design', years: 2, icon: 'security' },
        { name: 'Git Flow', years: 2, icon: 'account_tree' },
      ],
    },
  ];

  localizedCategories = computed(() => {
    const labels = this.i18n.t().stack.categories;
    return this.baseCategories.map((cat, idx) => ({
      ...cat,
      title: labels[idx]?.title ?? '',
      subtitle: labels[idx]?.subtitle ?? '',
    }));
  });

  featuredTechs: { name: string; icon: MaterialIconName }[] = [
    { name: 'Spring Boot', icon: 'api' },
    { name: 'Angular', icon: 'layers' },
    { name: 'Docker', icon: 'deployed_code' },
    { name: 'PostgreSQL', icon: 'database' },
  ];
}
