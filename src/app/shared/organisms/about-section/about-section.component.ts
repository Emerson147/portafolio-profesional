import {
  Component,
  inject,
  signal,
  computed,
  OnDestroy,
  AfterViewInit,
  PLATFORM_ID,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { GsapService } from '../../../core/services/gsap.service';
import { TranslateService } from '../../../core/services/translate.service';
import { prefersReducedMotion } from '../../../core/utils/dom.util';
import { ButtonComponent } from '../../atoms/button/button.component';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

interface CapabilityItem {
  label: string;
  icon: MaterialIconName;
}

@Component({
  selector: 'app-about-section',
  standalone: true,
  imports: [CommonModule, ButtonComponent, IconComponent, SectionHeaderComponent],
  template: `
    <section id="about" #sectionEl class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          index="01"
          [kicker]="i18n.t().about.kicker"
          [title]="i18n.t().about.title"
        />

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <!-- Portrait column (tonal M3 frame without hairline box) -->
          <div class="lg:col-span-4 min-w-0">
            <div class="max-w-xs space-y-5">
              <div class="rounded-[28px] overflow-hidden bg-surface-box shadow-m3-level1 aspect-[4/5]">
                <picture class="block w-full h-full">
                  <source type="image/webp" srcset="images/emerson_1.webp" />
                  <img
                    src="images/emerson_1.png"
                    alt="Emerson Quijada Rafael"
                    width="640"
                    height="855"
                    class="w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </div>

              <ul class="space-y-2.5 text-body-md text-muted list-none m-0 p-0">
                <li class="flex items-center gap-2.5">
                  <app-icon name="schedule" [size]="18" class="text-primary shrink-0" />
                  <span>{{ i18n.t().about.available }}</span>
                </li>
                <li class="flex items-center gap-2.5">
                  <app-icon name="location_on" [size]="18" class="text-muted shrink-0" />
                  <span>{{ i18n.t().about.location }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Narrative & capabilities -->
          <div class="lg:col-span-8 space-y-8 min-w-0">
            <div>
              <h3 class="text-headline-md-emphasized text-main tracking-tight">
                {{ i18n.t().about.name }}
              </h3>
              <p class="text-title-md text-muted font-medium mt-1">
                {{ i18n.t().about.subtitle }}
              </p>
            </div>

            <div class="space-y-4 text-body-lg text-muted leading-relaxed max-w-[65ch]">
              <p>
                {{ i18n.t().about.bio1 }}
                <strong class="font-semibold text-main">{{ i18n.t().about.bio1_backend }}</strong>
                {{ i18n.t().about.bio1_and }}
                <strong class="font-semibold text-main">{{ i18n.t().about.bio1_frontend }}</strong>.
              </p>
              <p>
                {{ i18n.t().about.bio2 }}
                <strong class="font-semibold text-main">{{ i18n.t().about.bio2_bold }}</strong>,
                {{ i18n.t().about.bio2_mid }}
                <strong class="font-semibold text-main">{{ i18n.t().about.bio2_devops }}</strong>
                {{ i18n.t().about.bio2_end }}
              </p>
              <blockquote class="border-l-2 border-primary/75 pl-5 py-0.5 text-body-md text-main/90 italic">
                {{ i18n.t().about.quote }}
              </blockquote>
            </div>

            <!-- Two-column borderless tonal capability surfaces -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div class="rounded-[24px] bg-surface-low p-5 sm:p-6 min-w-0">
                <h4 class="text-title-md-emphasized text-main mb-4 flex items-center gap-3">
                  <span
                    class="w-9 h-9 rounded-m3-md bg-primary-box text-on-primary-box inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <app-icon name="dns" [size]="19" />
                  </span>
                  {{ i18n.t().about.backend_label }}
                </h4>
                <ul class="space-y-3 text-body-md text-muted list-none m-0 p-0">
                  @for (item of backendItems; track item.label) {
                    <li class="flex items-center gap-3">
                      <app-icon [name]="item.icon" [size]="18" class="text-primary shrink-0" />
                      <span>{{ item.label }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="rounded-[24px] bg-surface-low p-5 sm:p-6 min-w-0">
                <h4 class="text-title-md-emphasized text-main mb-4 flex items-center gap-3">
                  <span
                    class="w-9 h-9 rounded-m3-md bg-tertiary-box text-on-tertiary-box inline-flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <app-icon name="web" [size]="19" />
                  </span>
                  {{ i18n.t().about.frontend_label }}
                </h4>
                <ul class="space-y-3 text-body-md text-muted list-none m-0 p-0">
                  @for (item of frontendItems; track item.label) {
                    <li class="flex items-center gap-3">
                      <app-icon [name]="item.icon" [size]="18" class="text-tertiary shrink-0" />
                      <span>{{ item.label }}</span>
                    </li>
                  }
                </ul>
              </div>
            </div>

            <!-- Focused Actions (1 primary CTA + 1 quiet external link) -->
            <div class="flex flex-wrap items-center gap-6 pt-2">
              <app-button
                variant="primary"
                href="cv/CV_Emerson_Quijada_Rafael.pdf"
                download="CV_Emerson_Quijada_Rafael.pdf"
              >
                <app-icon name="download" [size]="18" />
                {{ i18n.t().about.cta_cv_download }}
              </app-button>
              <a
                href="https://minimalist-portfolio-eta.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                class="focus-ring-m3 inline-flex items-center gap-1.5 text-label-lg-emphasized text-main hover:text-primary underline underline-offset-4 decoration-outline hover:decoration-primary transition-colors duration-200 py-2"
              >
                {{ i18n.t().about.cta_cv_online }}
                <app-icon name="arrowUpRight" [size]="16" />
              </a>
            </div>
          </div>
        </div>

        <!-- Summary Metrics -->
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 pt-10 border-t border-outline-sub/60">
          @for (stat of localizedStats(); track stat.label) {
            <div>
              <div class="text-display-sm-emphasized md:text-headline-lg-emphasized text-main font-bold tabular-nums">
                @if (stat.isNumber) {
                  <span>{{ stat.currentValue }}</span>{{ stat.suffix }}
                } @else {
                  {{ stat.value }}
                }
              </div>
              <div class="text-body-md text-muted mt-1">
                {{ stat.label }}
              </div>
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
export class AboutSectionComponent implements AfterViewInit, OnDestroy {
  @ViewChild('sectionEl') sectionRef!: ElementRef<HTMLElement>;

  private gsap = inject(GsapService);
  private platformId = inject(PLATFORM_ID);
  i18n = inject(TranslateService);

  private observer: IntersectionObserver | null = null;
  private counterTimer: ReturnType<typeof setTimeout> | null = null;
  private counterTween: gsap.core.Tween | null = null;

  backendItems: CapabilityItem[] = [
    { label: 'Java 21 · Spring Boot 3.5', icon: 'code2' },
    { label: 'PostgreSQL 16 · SQL Server', icon: 'database' },
    { label: 'Docker Compose · JWT', icon: 'security' },
  ];

  frontendItems: CapabilityItem[] = [
    { label: 'Angular 21 · Signals', icon: 'layers' },
    { label: 'Tailwind CSS 4 · OKLCH', icon: 'palette' },
    { label: 'Material 3 Expressive', icon: 'auto_awesome' },
  ];

  private statCounts = signal([2, 4]);

  localizedStats = computed(() => {
    const counts = this.statCounts();
    const t = this.i18n.t().about;
    return [
      { value: '2+', label: t.stat_years, isNumber: true, currentValue: counts[0], suffix: '+' },
      { value: '4+', label: t.stat_projects, isNumber: true, currentValue: counts[1], suffix: '+' },
      {
        value: t.stat_focus_value,
        label: t.stat_focus,
        isNumber: false,
        currentValue: 0,
        suffix: '',
      },
    ];
  });

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    if (prefersReducedMotion()) return;
    this.setupIntersectionObserver();
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    if (this.counterTimer) clearTimeout(this.counterTimer);
    this.counterTween?.kill();
  }

  private setupIntersectionObserver() {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target === this.sectionRef?.nativeElement) {
            this.counterTimer = setTimeout(() => this.animateCounters(), 120);
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    if (this.sectionRef?.nativeElement) {
      this.observer.observe(this.sectionRef.nativeElement);
    }
  }

  private animateCounters() {
    if (!isPlatformBrowser(this.platformId) || !this.gsap.gsap) return;
    const obj = { y: 0, p: 0 };
    this.counterTween = this.gsap.gsap.to(obj, {
      y: 2,
      p: 4,
      duration: 0.9,
      ease: 'power2.out',
      onUpdate: () => {
        this.statCounts.set([Math.round(obj.y), Math.round(obj.p)]);
      },
    });
  }
}
