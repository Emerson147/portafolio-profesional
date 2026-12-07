import { Component, inject, signal, computed, viewChildren, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateService } from '../../../core/services/translate.service';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

interface PillarIconSpec {
  headerIcon: MaterialIconName;
  itemIcons: MaterialIconName[];
}

const PILLAR_ICONS: PillarIconSpec[] = [
  {
    headerIcon: 'dns',
    itemIcons: ['code2', 'api', 'database', 'security'],
  },
  {
    headerIcon: 'web',
    itemIcons: ['layers', 'palette', 'auto_awesome', 'web'],
  },
];

const LAYER_ICONS: Record<string, MaterialIconName> = {
  architecture: 'hub',
  testing: 'science',
  infra: 'deployed_code',
};

@Component({
  selector: 'app-stack-section',
  standalone: true,
  imports: [CommonModule, IconComponent, SectionHeaderComponent],
  template: `
    <section id="stack" class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          index="04"
          [kicker]="i18n.t().stack.kicker"
          [title]="i18n.t().stack.title"
          [subtitle]="i18n.t().stack.subtitle"
        />

        <!-- Primary Technical Pillars (Purpose-first, zero age counters) -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (pillar of localizedPillars(); track pillar.title) {
            <div class="rounded-[28px] bg-surface-low p-5 sm:p-8 flex flex-col min-w-0">
              <div class="flex items-center gap-3.5 pb-5 mb-5 border-b border-outline-sub/55">
                <div
                  class="w-11 h-11 rounded-m3-md bg-primary-box text-on-primary-box flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <app-icon [name]="pillar.headerIcon" [size]="21" />
                </div>
                <div>
                  <h3 class="text-title-lg-emphasized text-main">
                    {{ pillar.title }}
                  </h3>
                  <p class="font-mono text-label-md text-muted">
                    {{ pillar.subtitle }}
                  </p>
                </div>
              </div>

              <ul class="space-y-3.5 list-none m-0 p-0">
                @for (item of pillar.items; track item.name) {
                  <li
                    class="group flex items-start gap-3.5 p-3 -mx-3 rounded-[16px] hover:bg-surface/75 transition-colors duration-200"
                  >
                    <div
                      class="w-9 h-9 rounded-[12px] bg-surface text-primary flex items-center justify-center shrink-0 mt-0.5 transition-colors duration-200 group-hover:bg-primary-box group-hover:text-on-primary-box"
                      aria-hidden="true"
                    >
                      <app-icon [name]="item.icon" [size]="18" [hoverFill]="true" />
                    </div>
                    <div class="min-w-0">
                      <p class="text-body-md font-semibold text-main leading-snug">
                        {{ item.name }}
                      </p>
                      <p class="text-[13.5px] text-muted leading-relaxed mt-0.5">
                        {{ item.role }}
                      </p>
                    </div>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <!-- Engineering & Operations Inspector (M3 Connected Button Group Tabs) -->
        <div class="rounded-[28px] bg-surface-low p-5 sm:p-9 mt-6 min-w-0">
          <div
            class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 pb-6 border-b border-outline-sub/55"
          >
            <div>
              <h3 class="text-title-lg-emphasized text-main">
                {{ i18n.t().stack.layer_heading }}
              </h3>
              <p class="text-body-md text-muted mt-1">
                {{ i18n.t().stack.layer_subtitle }}
              </p>
            </div>

            <div
              class="m3-btn-group shrink-0 max-w-full min-w-0"
              role="tablist"
              [attr.aria-label]="i18n.t().stack.layer_aria"
            >
              @for (layer of layers(); track layer.id; let idx = $index) {
                @let isActive = activeLayerId() === layer.id;
                <button
                  #tabEl
                  type="button"
                  role="tab"
                  [id]="'stack-tab-' + layer.id"
                  [attr.aria-selected]="isActive"
                  [attr.aria-controls]="'stack-panel-' + layer.id"
                  [attr.tabindex]="isActive ? 0 : -1"
                  (click)="selectLayer(layer.id)"
                  (keydown)="onTabKeydown($event, idx)"
                  class="m3-btn-group-item focus-ring-m3 font-mono text-label-md"
                >
                  <app-icon [name]="layerIcon(layer.id)" [size]="16" [filled]="isActive" />
                  <span>{{ layer.label }}</span>
                </button>
              }
            </div>
          </div>

          @for (layer of [activeLayer()]; track layer.id) {
            <div
              role="tabpanel"
              [id]="'stack-panel-' + layer.id"
              [attr.aria-labelledby]="'stack-tab-' + layer.id"
              class="overflow-hidden"
              [class.stack-panel--forward]="transitionDir() === 'forward'"
              [class.stack-panel--backward]="transitionDir() === 'backward'"
            >
              <div class="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 md:min-h-[168px]">
                @for (card of layer.cards; track card.title; let i = $index) {
                  <div
                    class="stack-card rounded-[20px] bg-surface hover:bg-surface-box/65 p-5 sm:p-6 flex flex-col justify-between gap-3 min-w-0 transition-[background-color,transform] duration-200 ease-m3-standard hover:-translate-y-0.5"
                    [style.--stagger-idx]="i"
                  >
                    <div>
                      <span class="font-mono text-label-sm text-primary font-semibold tabular-nums">
                        {{ (i + 1).toString().padStart(2, '0') }}
                      </span>
                      <h4 class="text-title-md-emphasized text-main mt-1.5 mb-2">
                        {{ card.title }}
                      </h4>
                      <p class="text-[13.5px] text-muted leading-relaxed">
                        {{ card.detail }}
                      </p>
                    </div>
                  </div>
                }
              </div>

              <div
                class="stack-applied pt-5 mt-6 border-t border-outline-sub/45 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-label-md"
              >
                <span class="text-muted">{{ i18n.t().stack.applied_in }}</span>
                <span class="text-primary font-semibold">{{ layer.applied }}</span>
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

      @keyframes stackSharedForward {
        from {
          opacity: 0;
          transform: translate3d(20px, 0, 0) scale(0.985);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      @keyframes stackSharedBackward {
        from {
          opacity: 0;
          transform: translate3d(-20px, 0, 0) scale(0.985);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      @keyframes stackAppliedIn {
        from {
          opacity: 0;
          transform: translate3d(0, 6px, 0);
        }
        to {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }

      @media (prefers-reduced-motion: no-preference) {
        .stack-panel--forward .stack-card {
          animation: stackSharedForward 340ms var(--md-sys-motion-easing-emphasized-decelerate)
            calc(var(--stagger-idx, 0) * 45ms) both;
        }

        .stack-panel--backward .stack-card {
          animation: stackSharedBackward 340ms var(--md-sys-motion-easing-emphasized-decelerate)
            calc(var(--stagger-idx, 0) * 45ms) both;
        }

        .stack-panel--forward .stack-applied,
        .stack-panel--backward .stack-applied {
          animation: stackAppliedIn 280ms var(--md-sys-motion-easing-emphasized-decelerate) 95ms
            both;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .stack-panel--forward .stack-card,
        .stack-panel--backward .stack-card,
        .stack-panel--forward .stack-applied,
        .stack-panel--backward .stack-applied {
          animation: m3ReducedFadeIn 150ms linear both;
        }

        .stack-card {
          transition: none;
          transform: none !important;
        }
      }
    `,
  ],
})
export class StackSectionComponent {
  i18n = inject(TranslateService);

  private tabRefs = viewChildren<ElementRef<HTMLButtonElement>>('tabEl');

  activeLayerId = signal<string>('architecture');
  transitionDir = signal<'none' | 'forward' | 'backward'>('none');

  localizedPillars = computed(() =>
    this.i18n.t().stack.pillars.map((pillar, idx) => {
      const iconSpec = PILLAR_ICONS[idx] ?? PILLAR_ICONS[0];
      return {
        ...pillar,
        headerIcon: iconSpec.headerIcon,
        items: pillar.items.map((item, itemIdx) => ({
          ...item,
          icon: iconSpec.itemIcons[itemIdx] ?? 'code2',
        })),
      };
    }),
  );

  layers = computed(() => this.i18n.t().stack.layers);

  activeLayer = computed(() => {
    const id = this.activeLayerId();
    const list = this.layers();
    return list.find((layer) => layer.id === id) ?? list[0];
  });

  selectLayer(id: string) {
    if (id === this.activeLayerId()) return;
    const list = this.layers();
    const prevIdx = list.findIndex((layer) => layer.id === this.activeLayerId());
    const nextIdx = list.findIndex((layer) => layer.id === id);
    if (prevIdx !== -1 && nextIdx !== -1) {
      this.transitionDir.set(nextIdx > prevIdx ? 'forward' : 'backward');
    }
    this.activeLayerId.set(id);
  }

  onTabKeydown(event: KeyboardEvent, currentIndex: number) {
    const list = this.layers();
    if (list.length === 0) return;

    let nextIndex = -1;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % list.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + list.length) % list.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = list.length - 1;
    }

    if (nextIndex === -1) return;

    event.preventDefault();
    this.selectLayer(list[nextIndex].id);
    this.tabRefs()[nextIndex]?.nativeElement?.focus();
  }

  layerIcon(id: string): MaterialIconName {
    return LAYER_ICONS[id] ?? 'hub';
  }
}
