import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '../../../core/services/translate.service';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';

const STEP_ICONS: MaterialIconName[] = [
  'architecture',
  'database',
  'code2',
  'rocket_launch',
];

@Component({
  selector: 'app-process-section',
  standalone: true,
  imports: [CommonModule, SectionHeaderComponent, IconComponent],
  template: `
    <section id="process" class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          index="02"
          [kicker]="i18n.t().process.kicker"
          [title]="i18n.t().process.title"
          [subtitle]="i18n.t().process.subtitle"
        />

        <!-- Vertical Zigzag Axis + Scroll-Driven Track -->
        <div class="timeline-wrapper relative">
          <!-- Desktop central axis track -->
          <div
            class="hidden md:block absolute left-1/2 top-6 bottom-6 w-px -translate-x-1/2 bg-outline-sub/60 overflow-hidden"
            aria-hidden="true"
          >
            <div class="timeline-fill w-full h-full bg-primary/75"></div>
          </div>

          <!-- Mobile left guide rail -->
          <div
            class="md:hidden absolute left-6 top-6 bottom-6 w-px bg-outline-sub/60 overflow-hidden"
            aria-hidden="true"
          >
            <div class="timeline-fill w-full h-full bg-primary/75"></div>
          </div>

          <ol class="space-y-8 md:space-y-10 list-none m-0 p-0 relative z-10">
            @for (step of i18n.t().process.steps; track step.num; let i = $index) {
              @let isEven = i % 2 === 0;
              @let isActive = activeStep() === i;
              <li
                class="process-step step-row group"
                [class.step-row--even]="isEven"
                [class.step-row--odd]="!isEven"
                (mouseenter)="activeStep.set(i)"
                (focusin)="activeStep.set(i)"
              >
                <!-- Central (desktop) / Left (mobile) M3 Shape-Morph Node -->
                <div class="step-node flex items-center justify-center relative">
                  <button
                    type="button"
                    (click)="activeStep.set(i)"
                    [attr.aria-pressed]="isActive"
                    [attr.aria-label]="step.num + ' — ' + step.title"
                    class="step-node-btn focus-ring-m3 w-12 h-12 inline-flex items-center justify-center cursor-pointer"
                    [class.step-node-btn--active]="isActive"
                  >
                    <app-icon [name]="stepIcon(i)" [size]="20" [filled]="isActive" />
                  </button>
                </div>

                <!-- Alternating Content Stage (open canvas resting, tonal 28px when active/hovered) -->
                <div
                  class="step-card rounded-[28px] p-5 sm:p-7 transition-[background-color,box-shadow,transform] duration-300 ease-m3-standard"
                  [class.bg-surface-low]="isActive"
                  [class.shadow-m3-level0]="!isActive"
                  [class.hover:bg-surface-low]="!isActive"
                >
                  <div
                    class="flex items-center gap-2 font-mono text-label-md tabular-nums mb-2"
                    [class.md:justify-end]="isEven"
                  >
                    <span class="text-primary font-semibold">{{ step.num }}</span>
                  </div>

                  <h3
                    class="text-title-lg-emphasized transition-colors duration-200"
                    [class.text-primary]="isActive"
                    [class.text-main]="!isActive"
                    [class.group-hover:text-primary]="!isActive"
                  >
                    {{ step.title }}
                  </h3>

                  <p class="text-body-md text-muted leading-relaxed mt-2">
                    {{ step.description }}
                  </p>

                  <p class="font-mono text-[12.5px] text-main/80 mt-4">
                    {{ step.deliverable }}
                  </p>
                </div>
              </li>
            }
          </ol>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      /* Mobile-first 2-col track + content; desktop flips into balanced 3-col zigzag */
      .step-row {
        display: grid;
        grid-template-columns: 48px minmax(0, 1fr);
        gap: 1rem;
        align-items: start;
      }

      .step-node {
        grid-column: 1;
        padding-top: 0.25rem;
      }

      .step-card {
        grid-column: 2;
        min-width: 0;
      }

      @media (min-width: 768px) {
        .step-row {
          grid-template-columns: minmax(0, 1fr) 64px minmax(0, 1fr);
          gap: 1.5rem;
          align-items: center;
        }

        .step-node {
          grid-column: 2;
          grid-row: 1;
          padding-top: 0;
        }

        .step-row--even .step-card {
          grid-column: 1;
          grid-row: 1;
          text-align: right;
          justify-self: end;
          max-width: 28rem;
          width: 100%;
        }

        .step-row--odd .step-card {
          grid-column: 3;
          grid-row: 1;
          text-align: left;
          justify-self: start;
          max-width: 28rem;
          width: 100%;
        }
      }

      /* M3 Expressive Node Shape Morph (16px squircle <-> 24px circle on 48px node, no 9999px overshoot) */
      .step-node-btn {
        border-radius: var(--md-sys-shape-corner-large);
        background-color: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface-variant);
        border: 1px solid var(--md-sys-color-outline-variant);
        box-shadow: var(--md-sys-elevation-level0);
        transition:
          border-radius var(--md-sys-motion-duration-medium2) var(--md-sys-motion-easing-standard),
          background-color var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard),
          color var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard),
          border-color var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard),
          box-shadow var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-standard),
          transform var(--md-sys-motion-spring-expressive-fast-spatial-duration)
            var(--md-sys-motion-spring-expressive-fast-spatial);
      }

      .step-node-btn:hover {
        border-color: var(--md-sys-color-primary);
        color: var(--md-sys-color-primary);
      }

      .step-node-btn--active {
        border-radius: 24px;
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
        border-color: transparent;
        transform: scale(1.08);
        box-shadow: var(--md-sys-elevation-level1);
      }

      @keyframes growTimeline {
        from {
          transform: scaleY(0);
        }
        to {
          transform: scaleY(1);
        }
      }

      @keyframes processStepReveal {
        from {
          opacity: 0;
          translate: 0 20px;
        }
        to {
          opacity: 1;
          translate: 0 0;
        }
      }

      @media (prefers-reduced-motion: no-preference) {
        @supports ((animation-timeline: scroll()) and (animation-range: 0% 100%)) {
          .timeline-wrapper {
            view-timeline: --process-timeline block;
          }

          .timeline-fill {
            transform-origin: top center;
            animation: growTimeline auto linear both;
            animation-timeline: --process-timeline;
            animation-range: entry 20% cover 68%;
          }

          .process-step {
            animation: processStepReveal auto linear both;
            animation-timeline: view();
            animation-range: entry 0% entry 32%;
          }
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .timeline-fill,
        .process-step {
          animation: none;
          opacity: 1;
          transform: none;
        }

        .step-node-btn {
          transition-duration: var(--md-sys-motion-duration-short3);
          transition-timing-function: linear;
        }

        .step-node-btn--active {
          transform: none;
        }
      }
    `,
  ],
})
export class ProcessSectionComponent {
  i18n = inject(TranslateService);
  activeStep = signal(0);

  stepIcon(index: number): MaterialIconName {
    return STEP_ICONS[index] ?? 'code2';
  }
}
