import {
  Component,
  ChangeDetectorRef,
  input,
  output,
  computed,
  effect,
  inject,
  viewChild,
  ElementRef,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Project } from '../../../core/data/projects.data';
import { TranslateService } from '../../../core/services/translate.service';
import { IconComponent } from '../../atoms/icon/icon.component';

@Component({
  selector: 'app-project-detail-modal',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <dialog
      #dialogEl
      class="project-dialog"
      [attr.aria-labelledby]="project() ? 'project-modal-title' : null"
      (cancel)="onCancel($event)"
      (pointerdown)="onDialogPointerDown($event)"
      (pointerup)="onDialogPointerUp($event)"
    >
      @if (localizedProject(); as p) {
        <div
          #panelEl
          tabindex="-1"
          class="project-dialog-panel relative z-10 w-full max-w-[1440px] h-[calc(100dvh-1.5rem)] sm:h-[calc(100dvh-2.5rem)] lg:h-[calc(100dvh-3rem)] bg-surface text-main rounded-[24px] sm:rounded-[28px] overflow-hidden flex flex-col shadow-m3-level4 outline-none"
        >
          <!-- Sticky Top Action Bar -->
          <header
            class="shrink-0 flex items-center justify-between gap-4 px-6 sm:px-8 py-4 bg-surface/95 backdrop-blur-md border-b border-outline-sub/50"
          >
            <div class="font-mono text-label-md text-muted flex items-center gap-2.5 min-w-0">
              @if (totalCount() > 0) {
                <span class="tabular-nums font-semibold text-main shrink-0">
                  {{ (currentIndex() + 1).toString().padStart(2, '0') }} /
                  {{ totalCount().toString().padStart(2, '0') }}
                </span>
                <span aria-hidden="true" class="shrink-0">·</span>
              }
              <span class="text-primary font-semibold shrink-0">{{ getStatusLabel(p.status) }}</span>
              <span aria-hidden="true" class="hidden sm:inline shrink-0">·</span>
              <span class="hidden sm:inline truncate">{{ p.date }}</span>
            </div>

            <div class="flex items-center gap-1.5 shrink-0">
              @if (p.demo) {
                <a
                  [href]="p.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface-low flex items-center justify-center text-muted hover:text-primary hover:bg-surface-box transition-colors duration-200"
                  [attr.aria-label]="i18n.t().projects.view_demo + ': ' + p.title"
                >
                  <app-icon name="externalLink" [size]="17" />
                </a>
              }
              @if (p.github) {
                <a
                  [href]="p.github"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface-low flex items-center justify-center text-muted hover:text-primary hover:bg-surface-box transition-colors duration-200"
                  [attr.aria-label]="i18n.t().projects.github + ': ' + p.title"
                >
                  <app-icon name="github" [size]="17" />
                </a>
              }
              <button
                #closeBtn
                type="button"
                autofocus
                (click)="close.emit()"
                class="state-layer focus-ring-m3 w-10 h-10 rounded-m3-full bg-surface-box flex items-center justify-center text-muted hover:text-main cursor-pointer transition-colors duration-200"
                [attr.aria-label]="i18n.t().projects.close"
              >
                <app-icon name="x" [size]="18" />
              </button>
            </div>
          </header>

          <!-- Scrollable Case Content -->
          <div #scrollArea class="flex-1 overflow-y-auto overscroll-contain">
            <!-- Tonal Case Hero + Side Metrics Showcase -->
            <div class="bg-surface-low px-6 sm:px-10 pt-7 pb-8 border-b border-outline-sub/45">
              <div class="grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-7 lg:gap-8 items-center">
                <div>
                  <div class="font-mono text-label-md text-muted flex flex-wrap items-center gap-2 mb-2.5">
                    <span>{{ p.role }}</span>
                    @if (p.duration) {
                      <span aria-hidden="true">·</span>
                      <span>{{ p.duration }}</span>
                    }
                  </div>

                  <h1
                    id="project-modal-title"
                    class="text-headline-md-emphasized sm:text-headline-lg-emphasized text-main tracking-tight mb-3"
                  >
                    {{ p.title }}
                  </h1>
                  <p class="text-body-md text-muted leading-relaxed mb-5 max-w-[62ch]">
                    {{ p.desc }}
                  </p>

                  @if (p.tags.length > 0) {
                    <div class="flex flex-wrap gap-2 mb-5">
                      @for (tag of p.tags; track tag) {
                        <span
                          class="font-mono text-[12px] text-main/85 bg-surface px-3 py-1 rounded-[8px]"
                        >
                          {{ tag }}
                        </span>
                      }
                    </div>
                  }

                  <div class="flex flex-wrap gap-3">
                    @if (p.demo) {
                      <a
                        [href]="p.demo"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-m3 btn-m3-filled focus-ring-m3"
                      >
                        <span>{{ i18n.t().projects.view_demo }}</span>
                        <app-icon name="externalLink" [size]="16" />
                      </a>
                    }
                    @if (p.github) {
                      <a
                        [href]="p.github"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="btn-m3 btn-m3-tonal focus-ring-m3"
                      >
                        <app-icon name="github" [size]="16" />
                        <span>{{ i18n.t().projects.github }}</span>
                      </a>
                    }
                  </div>
                </div>

                <!-- Elevated Tonal Metrics Grid -->
                <div class="rounded-[22px] bg-surface-box/85 p-5 sm:p-6">
                  <p class="font-mono text-[12px] text-muted mb-4">
                    {{ i18n.t().projects.metrics_heading }}
                  </p>
                  <dl class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 m-0">
                    @for (metric of p.localizedMetrics; track metric.label) {
                      <div class="min-w-0 flex flex-col gap-1">
                        <dd
                          class="order-1 font-mono text-headline-sm-emphasized sm:text-headline-md-emphasized text-primary tabular-nums m-0"
                        >
                          {{ metric.value }}
                        </dd>
                        <dt class="order-2 font-mono text-[12px] text-muted leading-snug">
                          {{ metric.label }}
                        </dt>
                      </div>
                    }
                  </dl>
                </div>
              </div>
            </div>

            <!-- Architectural Breakdown & Learnings -->
            <div class="px-6 sm:px-10 py-7 space-y-6 bg-surface">
              @if (p.challenge || p.solution) {
                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                  @if (p.challenge) {
                    <section class="bg-surface-low rounded-[20px] p-5 sm:p-6">
                      <h2 class="text-title-md-emphasized text-main mb-2 flex items-center gap-2">
                        <app-icon name="architecture" [size]="18" class="text-primary" />
                        <span>{{ i18n.t().projects.challenge_title }}</span>
                      </h2>
                      <p class="text-body-md text-muted leading-relaxed">
                        {{ p.challenge }}
                      </p>
                    </section>
                  }

                  @if (p.solution) {
                    <section class="bg-surface-low rounded-[20px] p-5 sm:p-6">
                      <h2 class="text-title-md-emphasized text-main mb-2 flex items-center gap-2">
                        <app-icon name="code2" [size]="18" class="text-primary" />
                        <span>{{ i18n.t().projects.solution_title }}</span>
                      </h2>
                      <p class="text-body-md text-muted leading-relaxed">
                        {{ p.solution }}
                      </p>
                    </section>
                  }
                </div>
              }

              @if (p.learnings && p.learnings.length > 0) {
                <section>
                  <h2 class="text-title-md-emphasized text-main mb-3.5">
                    {{ i18n.t().projects.learnings_title }}
                  </h2>
                  <ul class="grid grid-cols-1 md:grid-cols-2 gap-3 list-none m-0 p-0">
                    @for (learning of p.learnings; track $index; let i = $index) {
                      <li class="flex items-start gap-3 p-3.5 bg-surface-low rounded-[16px]">
                        <span
                          class="shrink-0 w-7 h-7 rounded-m3-full bg-primary-box text-on-primary-box flex items-center justify-center font-mono text-label-sm-emphasized tabular-nums"
                        >
                          {{ (i + 1).toString().padStart(2, '0') }}
                        </span>
                        <p class="text-body-md text-main leading-relaxed pt-0.5">
                          {{ learning }}
                        </p>
                      </li>
                    }
                  </ul>
                </section>
              }
            </div>
          </div>

          <!-- Sticky Bottom Prev / Next Navigator -->
          @if (totalCount() > 1) {
            <footer
              class="shrink-0 flex items-center justify-between gap-4 px-6 sm:px-8 py-3.5 bg-surface-low/95 border-t border-outline-sub/50"
            >
              <button
                type="button"
                [disabled]="!hasPrev()"
                (click)="previous.emit()"
                class="focus-ring-m3 inline-flex items-center gap-2 font-mono text-label-md px-3 py-2 rounded-[12px] text-main hover:bg-surface-box disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200"
              >
                <app-icon name="arrowBack" [size]="16" />
                <span>{{ i18n.t().projects.prev_project }}</span>
              </button>

              <div class="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                @for (item of indexRange(); track item) {
                  <span
                    class="h-1.5 rounded-full transition-all duration-200"
                    [class.w-5]="item === currentIndex()"
                    [class.bg-primary]="item === currentIndex()"
                    [class.w-1.5]="item !== currentIndex()"
                    [class.bg-outline-sub]="item !== currentIndex()"
                  ></span>
                }
              </div>

              <button
                type="button"
                [disabled]="!hasNext()"
                (click)="next.emit()"
                class="focus-ring-m3 inline-flex items-center gap-2 font-mono text-label-md px-3 py-2 rounded-[12px] text-main hover:bg-surface-box disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors duration-200"
              >
                <span>{{ i18n.t().projects.next_project }}</span>
                <app-icon name="arrowRight" [size]="16" />
              </button>
            </footer>
          }
        </div>
      }
    </dialog>
  `,
  styles: [
    `
      :host {
        display: contents;
      }

      .project-dialog[open] {
        position: fixed;
        inset: 0;
        width: 100vw;
        max-width: 100vw;
        height: 100dvh;
        max-height: 100dvh;
        margin: 0;
        padding: 0.75rem;
        border: none;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        overscroll-behavior: contain;
      }

      @media (min-width: 640px) {
        .project-dialog[open] {
          padding: 1.25rem;
        }
      }

      @media (min-width: 1024px) {
        .project-dialog[open] {
          padding: 1.5rem 2rem;
        }
      }

      .project-dialog::backdrop {
        overflow: hidden;
        overscroll-behavior: contain;
        background-color: transparent;
        backdrop-filter: blur(0px);
      }

      .project-dialog[open]::backdrop {
        background-color: color-mix(in oklab, var(--md-sys-color-scrim) 68%, transparent);
        backdrop-filter: blur(12px);
      }

      :host-context(html:not(.project-morph-vt)) .project-dialog::backdrop {
        transition-property: background-color, backdrop-filter, display, overlay;
        transition-duration: 360ms;
        transition-timing-function: var(--md-sys-motion-easing-emphasized-decelerate);
        transition-behavior: allow-discrete;
      }

      :host-context(html:not(.project-morph-vt)) .project-dialog[open]::backdrop {
        @starting-style {
          background-color: transparent;
          backdrop-filter: blur(0px);
        }
      }

      /* Non-VT fallback entry for centered surface (skipped while Container Transform runs) */
      :host-context(html:not(.project-morph-vt)) .project-dialog[open] .project-dialog-panel {
        opacity: 1;
        transition-property: opacity, transform;
        transition-duration: 280ms;
        transition-timing-function: var(--md-sys-motion-easing-emphasized-decelerate);

        @starting-style {
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: no-preference) {
        :host-context(html:not(.project-morph-vt)) .project-dialog[open] .project-dialog-panel {
          transform: scale(1) translateY(0);

          @starting-style {
            opacity: 0;
            transform: scale(0.96) translateY(10px);
          }
        }
      }

      :host-context(html.project-morph-vt) .project-dialog-panel {
        transition: none !important;
      }

      @media (prefers-reduced-motion: reduce) {
        .project-dialog-panel,
        .project-dialog::backdrop {
          transition: none;
        }
      }
    `,
  ],
})
export class ProjectDetailModalComponent {
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  i18n = inject(TranslateService);

  project = input<Project | null>(null);
  visible = input<boolean>(false);
  currentIndex = input<number>(0);
  totalCount = input<number>(0);
  hasPrev = input<boolean>(false);
  hasNext = input<boolean>(false);

  close = output<void>();
  previous = output<void>();
  next = output<void>();

  private dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogEl');
  private panelRef = viewChild<ElementRef<HTMLElement>>('panelEl');
  private scrollAreaRef = viewChild<ElementRef<HTMLElement>>('scrollArea');
  private closeBtnRef = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  private pressedOnBackdrop = false;

  indexRange = computed(() => Array.from({ length: this.totalCount() }, (_, i) => i));

  localizedProject = computed(() => {
    const p = this.project();
    if (!p) return null;
    const isEs = this.i18n.lang() === 'es';
    const tr = this.i18n.t().projects.translations[p.slug];
    return {
      ...p,
      title: tr?.title ?? p.title,
      desc: tr?.desc ?? p.desc,
      role: tr?.role ?? p.role,
      date: tr?.date ?? p.date,
      duration: tr?.duration ?? p.duration,
      challenge: tr?.challenge ?? p.challenge,
      solution: tr?.solution ?? p.solution,
      learnings: tr?.learnings ?? p.learnings,
      localizedMetrics: p.metrics.map((m) => ({
        value: m.value,
        label: isEs ? m.label : m.labelEn,
      })),
    };
  });

  constructor() {
    effect(() => {
      if (!isPlatformBrowser(this.platformId)) return;
      const dialog = this.dialogRef()?.nativeElement;
      if (!dialog) return;

      const current = this.project();
      if (current) {
        this.resetScroll();
        if (!dialog.open && typeof dialog.showModal === 'function') {
          dialog.showModal();
        }
      } else if (dialog.open && typeof dialog.close === 'function') {
        dialog.close();
      }
    });
  }

  syncOpen(morphName?: string) {
    if (!isPlatformBrowser(this.platformId)) return;
    this.cdr.detectChanges();
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog && !dialog.open && typeof dialog.showModal === 'function') {
      dialog.showModal();
    }
    this.setMorphName(morphName ?? '');
    this.resetScroll();
  }

  syncClose() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.setMorphName('');
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog?.open && typeof dialog.close === 'function') {
      dialog.close();
    }
  }

  setMorphName(name: string) {
    const panel = this.panelRef()?.nativeElement;
    if (panel) {
      panel.style.viewTransitionName = name;
    }
  }

  focusInitialControl() {
    const target = this.closeBtnRef()?.nativeElement ?? this.panelRef()?.nativeElement;
    target?.focus();
  }

  resetScroll() {
    const scrollEl = this.scrollAreaRef()?.nativeElement;
    if (scrollEl) {
      scrollEl.scrollTop = 0;
    }
  }

  onCancel(event: Event) {
    event.preventDefault();
    this.close.emit();
  }

  onDialogPointerDown(event: PointerEvent) {
    this.pressedOnBackdrop = this.isOutsidePanel(event.target);
  }

  onDialogPointerUp(event: PointerEvent) {
    if (this.pressedOnBackdrop && this.isOutsidePanel(event.target)) {
      this.close.emit();
    }
    this.pressedOnBackdrop = false;
  }

  private isOutsidePanel(target: EventTarget | null): boolean {
    const panel = this.panelRef()?.nativeElement;
    const dialog = this.dialogRef()?.nativeElement;
    if (!dialog || !(target instanceof Node)) return false;
    return !panel || !panel.contains(target);
  }

  getStatusLabel(status: Project['status']): string {
    const t = this.i18n.t().projects;
    switch (status) {
      case 'Completado':
        return t.status_completed;
      case 'En Progreso':
        return t.status_in_progress;
      case 'Mantenimiento':
        return t.status_maintenance;
    }
  }
}
