import {
  Component,
  ChangeDetectorRef,
  inject,
  signal,
  computed,
  viewChild,
  viewChildren,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PROJECTS, Project } from '../../../core/data/projects.data';
import { TranslateService } from '../../../core/services/translate.service';
import { prefersReducedMotion } from '../../../core/utils/dom.util';
import { ProjectDetailModalComponent } from '../project-detail-modal/project-detail-modal.component';
import { IconComponent } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

type ViewTransitionLike = {
  finished: Promise<void>;
  skipTransition?: () => void;
};

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

const CORE_STACK_FILTERS = ['all', 'Angular', 'Spring Boot', 'PostgreSQL'] as const;

@Component({
  selector: 'app-projects-section',
  standalone: true,
  imports: [CommonModule, ProjectDetailModalComponent, IconComponent, SectionHeaderComponent],
  template: `
    <section id="projects" class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          index="03"
          [kicker]="i18n.t().projects.kicker"
          [title]="i18n.t().projects.title"
          [subtitle]="i18n.t().projects.subtitle"
        />

        <!-- M3 Expressive Round Connected Button Group -->
        <div
          class="m3-btn-group mb-10"
          role="group"
          [attr.aria-label]="i18n.t().projects.filter_aria"
        >
          @for (filter of coreFilters; track filter) {
            <button
              type="button"
              (click)="filterBy(filter)"
              [attr.aria-pressed]="activeFilter() === filter"
              class="m3-btn-group-item focus-ring-m3 font-mono text-label-md"
            >
              @if (activeFilter() === filter) {
                <span class="m3-btn-group-check" aria-hidden="true">
                  <app-icon name="check" [size]="15" />
                </span>
              }
              <span>{{ filter === 'all' ? i18n.t().projects.filter_all : filter }}</span>
              <span class="m3-btn-group-badge">{{ getProjectCount(filter) }}</span>
            </button>
          }
        </div>

        <!-- 2-Column Editorial Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          @for (project of filteredProjectsSafe(); track project.slug; let i = $index) {
            @let isFeatured = i === 0 && activeFilter() === 'all';
            <article
              #cardEl
              [attr.data-project-slug]="project.slug"
              class="project-card visible card-tonal overflow-hidden flex flex-col justify-between group min-w-0"
              [class.md:col-span-2]="isFeatured"
            >
              <!-- Accessible full-card trigger -->
              <button
                type="button"
                (click)="openModal(project)"
                [attr.aria-label]="i18n.t().projects.open_details + ': ' + project.localizedTitle"
                class="focus-ring-m3 absolute inset-0 z-10 w-full h-full cursor-pointer rounded-[28px] bg-transparent"
              ></button>

              @if (isFeatured) {
                <!-- Featured Asymmetric Case Card -->
                <div
                  class="p-5 sm:p-9 grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-6 md:gap-8 items-stretch flex-1 pointer-events-none"
                >
                  <div class="flex flex-col justify-between gap-6 min-w-0">
                    <div class="space-y-4">
                      <div class="flex flex-wrap items-center justify-between gap-3">
                        <div class="font-mono text-label-md text-muted flex flex-wrap items-center gap-x-2">
                          <span class="text-main/50 tabular-nums font-semibold">
                            {{ (i + 1).toString().padStart(2, '0') }}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span class="text-primary font-semibold">{{ getStatusLabel(project.status) }}</span>
                          <span aria-hidden="true">·</span>
                          <span>{{ project.localizedDate }}</span>
                        </div>

                        <span class="font-mono text-[12px] text-muted bg-surface px-3 py-1 rounded-[8px]">
                          {{ project.localizedRole }}
                        </span>
                      </div>

                      <h3
                        class="text-headline-sm-emphasized md:text-headline-md-emphasized text-main group-hover:text-primary transition-colors duration-200 tracking-tight"
                      >
                        {{ project.localizedTitle }}
                      </h3>

                      <p class="text-body-md text-muted leading-relaxed max-w-[56ch]">
                        {{ project.localizedDesc }}
                      </p>
                    </div>

                    <div class="flex flex-wrap gap-2">
                      @for (tag of project.tags; track tag) {
                        <span
                          class="font-mono text-[12px] text-main/80 bg-surface px-2.5 py-1 rounded-[8px]"
                        >
                          {{ tag }}
                        </span>
                      }
                    </div>
                  </div>

                  <!-- Nested Tonal Impact Surface -->
                  <div
                    class="rounded-[20px] bg-surface-box/85 p-5 sm:p-6 flex flex-col justify-between gap-6 min-w-0"
                  >
                    <div class="flex items-center justify-between gap-3">
                      <span class="font-mono text-[12px] text-muted">
                        {{ i18n.t().projects.metrics_heading }}
                      </span>

                      <div class="flex items-center gap-1.5 relative z-20 pointer-events-auto shrink-0">
                        @if (project.github) {
                          <a
                            [href]="project.github"
                            target="_blank"
                            rel="noopener noreferrer"
                            [attr.aria-label]="project.localizedTitle + ' — GitHub'"
                            class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface/85 flex items-center justify-center text-muted hover:text-primary hover:bg-surface transition-colors duration-200"
                          >
                            <app-icon name="github" [size]="17" />
                          </a>
                        }
                        @if (project.demo) {
                          <a
                            [href]="project.demo"
                            target="_blank"
                            rel="noopener noreferrer"
                            [attr.aria-label]="project.localizedTitle + ' — Demo'"
                            class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface/85 flex items-center justify-center text-muted hover:text-primary hover:bg-surface transition-colors duration-200"
                          >
                            <app-icon name="externalLink" [size]="17" />
                          </a>
                        }
                      </div>
                    </div>

                    <dl class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 m-0">
                      @for (metric of project.localizedMetrics; track metric.label) {
                        <div class="min-w-0 flex flex-col gap-1">
                          <dd class="order-1 text-headline-sm-emphasized text-main font-mono tabular-nums m-0">
                            {{ metric.value }}
                          </dd>
                          <dt class="order-2 text-[12px] font-mono text-muted leading-snug">
                            {{ metric.label }}
                          </dt>
                        </div>
                      }
                    </dl>

                    <div class="flex items-center justify-end pt-2 border-t border-outline-sub/45">
                      <span
                        class="font-mono text-label-md text-primary font-semibold inline-flex items-center gap-1.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        {{ i18n.t().projects.open_details }}
                        <app-icon name="arrowUpRight" [size]="15" />
                      </span>
                    </div>
                  </div>
                </div>
              } @else {
                <!-- Balanced 2-Column Bento Card -->
                <div class="p-5 sm:p-8 flex-1 flex flex-col justify-between gap-6 pointer-events-none min-w-0">
                  <div class="space-y-3.5">
                    <!-- Top Metadata + Role & External Actions -->
                    <div class="flex items-center justify-between gap-3">
                      <div class="font-mono text-label-md text-muted flex flex-wrap items-center gap-x-2">
                        <span class="text-main/50 tabular-nums font-semibold">
                          {{ (i + 1).toString().padStart(2, '0') }}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span class="text-primary font-semibold">{{ getStatusLabel(project.status) }}</span>
                        <span aria-hidden="true">·</span>
                        <span>{{ project.localizedDate }}</span>
                      </div>

                      <div class="flex items-center gap-1.5 relative z-20 pointer-events-auto shrink-0">
                        @if (project.github) {
                          <a
                            [href]="project.github"
                            target="_blank"
                            rel="noopener noreferrer"
                            [attr.aria-label]="project.localizedTitle + ' — GitHub'"
                            class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface/80 flex items-center justify-center text-muted hover:text-primary hover:bg-surface transition-colors duration-200"
                          >
                            <app-icon name="github" [size]="16" />
                          </a>
                        }
                        @if (project.demo) {
                          <a
                            [href]="project.demo"
                            target="_blank"
                            rel="noopener noreferrer"
                            [attr.aria-label]="project.localizedTitle + ' — Demo'"
                            class="state-layer focus-ring-m3 w-9 h-9 rounded-m3-full bg-surface/80 flex items-center justify-center text-muted hover:text-primary hover:bg-surface transition-colors duration-200"
                          >
                            <app-icon name="externalLink" [size]="16" />
                          </a>
                        }
                      </div>
                    </div>

                    <div>
                      <p class="font-mono text-[12px] text-muted mb-1.5">
                        {{ project.localizedRole }}
                      </p>
                      <h3
                        class="text-headline-sm-emphasized text-main group-hover:text-primary transition-colors duration-200 tracking-tight"
                      >
                        {{ project.localizedTitle }}
                      </h3>
                    </div>

                    <p class="text-body-md text-muted leading-relaxed">
                      {{ project.localizedDesc }}
                    </p>
                  </div>

                  <!-- Unified Tonal Metrics Inset + Stack Footer -->
                  <div class="space-y-4">
                    <dl class="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 rounded-[18px] bg-surface-box/75 p-4 m-0">
                      @for (metric of project.localizedMetrics; track metric.label) {
                        <div class="min-w-0 flex flex-col gap-1">
                          <dd class="order-1 text-title-lg-emphasized text-main font-mono tabular-nums m-0">
                            {{ metric.value }}
                          </dd>
                          <dt class="order-2 text-[12px] font-mono text-muted leading-snug">
                            {{ metric.label }}
                          </dt>
                        </div>
                      }
                    </dl>

                    <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                      <div class="flex flex-wrap gap-1.5">
                        @for (tag of project.tags; track tag) {
                          <span
                            class="font-mono text-[11.5px] text-main/80 bg-surface px-2.5 py-0.5 rounded-[7px]"
                          >
                            {{ tag }}
                          </span>
                        }
                      </div>
                      <span
                        class="font-mono text-label-md text-primary font-semibold shrink-0 inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        {{ i18n.t().projects.open_details }}
                        <app-icon name="arrowUpRight" [size]="14" />
                      </span>
                    </div>
                  </div>
                </div>
              }
            </article>
          }
        </div>
      </div>
    </section>

    <!-- Centered Container-Transform Case Study Dialog -->
    <app-project-detail-modal
      #modalComp
      [project]="selectedProject()"
      [visible]="modalVisible()"
      [currentIndex]="selectedIndex()"
      [totalCount]="filteredProjects().length"
      [hasPrev]="selectedIndex() > 0"
      [hasNext]="selectedIndex() >= 0 && selectedIndex() < filteredProjects().length - 1"
      (close)="closeModal()"
      (previous)="navigateModal(-1)"
      (next)="navigateModal(1)"
    />
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class ProjectsSectionComponent implements OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  i18n = inject(TranslateService);

  private cardElements = viewChildren<ElementRef<HTMLElement>>('cardEl');
  private modalComp = viewChild<ProjectDetailModalComponent>('modalComp');

  private activeTransition: ViewTransitionLike | null = null;
  private activeOriginSlug: string | null = null;

  readonly coreFilters = CORE_STACK_FILTERS;

  activeFilter = signal<string>('all');
  selectedProject = signal<Project | null>(null);
  modalVisible = signal<boolean>(false);

  projects: Project[] = PROJECTS;

  projectsSafe = computed(() => {
    const isEs = this.i18n.lang() === 'es';
    const trMap = this.i18n.t().projects.translations;
    return this.projects.map((project) => {
      const tr = trMap[project.slug];
      return {
        ...project,
        localizedTitle: tr?.title ?? project.title,
        localizedDesc: tr?.desc ?? project.desc,
        localizedRole: tr?.role ?? project.role,
        localizedDate: tr?.date ?? project.date,
        localizedMetrics: project.metrics.map((m) => ({
          value: m.value,
          label: isEs ? m.label : m.labelEn,
        })),
      };
    });
  });

  filteredProjects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'all' ? this.projects : this.projects.filter((p) => p.tags.includes(filter));
  });

  filteredProjectsSafe = computed(() => {
    const filter = this.activeFilter();
    const list = this.projectsSafe();
    return filter === 'all' ? list : list.filter((p) => p.tags.includes(filter));
  });

  selectedIndex = computed(() => {
    const currentSlug = this.selectedProject()?.slug;
    if (!currentSlug) return -1;
    return this.filteredProjects().findIndex((p) => p.slug === currentSlug);
  });

  ngOnDestroy() {
    this.activeTransition?.skipTransition?.();
    this.cleanupVtState();
  }

  filterBy(tech: string) {
    if (this.activeFilter() === tech) return;

    if (!this.canUseViewTransitions()) {
      this.activeFilter.set(tech);
      return;
    }

    this.activeTransition?.skipTransition?.();
    this.cleanupVtState();

    const doc = document as DocumentWithVT;
    const html = document.documentElement;
    html.classList.add('project-grid-vt');

    const assignGridNames = () => {
      this.cardElements().forEach((ref) => {
        const el = ref.nativeElement;
        const slug = el.getAttribute('data-project-slug');
        if (slug) {
          el.classList.add('project-card-vt');
          el.style.viewTransitionName = `proj-card-${slug}`;
        }
      });
    };

    assignGridNames();

    const transition = doc.startViewTransition!(() => {
      this.activeFilter.set(tech);
      this.cdr.detectChanges();
      assignGridNames();
    });
    this.activeTransition = transition;

    transition.finished
      .catch(() => undefined)
      .finally(() => {
        this.cardElements().forEach((ref) => {
          ref.nativeElement.classList.remove('project-card-vt');
          ref.nativeElement.style.viewTransitionName = '';
        });
        html.classList.remove('project-grid-vt');
        if (this.activeTransition === transition) {
          this.activeTransition = null;
        }
      });
  }

  openModal(project: Project) {
    this.activeTransition?.skipTransition?.();
    this.cleanupVtState();
    this.activeOriginSlug = project.slug;

    const cardEl = this.findCardEl(project.slug);
    if (!this.canUseViewTransitions() || !cardEl) {
      this.selectedProject.set(project);
      this.modalVisible.set(true);
      this.cdr.detectChanges();
      this.modalComp()?.syncOpen();
      return;
    }

    const doc = document as DocumentWithVT;
    const html = document.documentElement;
    html.classList.add('project-morph-vt', 'project-morph-open');
    cardEl.style.viewTransitionName = 'project-morph';

    const transition = doc.startViewTransition!(() => {
      cardEl.style.viewTransitionName = '';
      this.selectedProject.set(project);
      this.modalVisible.set(true);
      this.cdr.detectChanges();
      this.modalComp()?.syncOpen('project-morph');
    });
    this.activeTransition = transition;

    transition.finished
      .catch(() => undefined)
      .finally(() => {
        this.modalComp()?.setMorphName('');
        cardEl.style.viewTransitionName = '';
        html.classList.remove('project-morph-vt', 'project-morph-open');
        if (this.activeTransition === transition) {
          this.activeTransition = null;
        }
        this.modalComp()?.focusInitialControl();
      });
  }

  closeModal() {
    const modal = this.modalComp();
    const targetSlug = this.selectedProject()?.slug ?? this.activeOriginSlug;
    const cardEl = targetSlug ? this.findCardEl(targetSlug) : null;

    if (!this.canUseViewTransitions() || !modal || !cardEl) {
      this.activeTransition?.skipTransition?.();
      this.cleanupVtState();
      modal?.syncClose();
      this.modalVisible.set(false);
      this.selectedProject.set(null);
      this.activeOriginSlug = null;
      cardEl?.querySelector<HTMLButtonElement>('button')?.focus();
      return;
    }

    this.activeTransition?.skipTransition?.();
    this.cleanupVtState();

    const doc = document as DocumentWithVT;
    const html = document.documentElement;
    html.classList.add('project-morph-vt', 'project-morph-close');
    modal.setMorphName('project-morph');

    const transition = doc.startViewTransition!(() => {
      modal.syncClose();
      this.modalVisible.set(false);
      this.selectedProject.set(null);
      this.cdr.detectChanges();
      cardEl.style.viewTransitionName = 'project-morph';
    });
    this.activeTransition = transition;

    transition.finished
      .catch(() => undefined)
      .finally(() => {
        cardEl.style.viewTransitionName = '';
        html.classList.remove('project-morph-vt', 'project-morph-close');
        this.activeOriginSlug = null;
        if (this.activeTransition === transition) {
          this.activeTransition = null;
        }
        cardEl.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
      });
  }

  navigateModal(delta: -1 | 1) {
    const list = this.filteredProjects();
    const nextIdx = this.selectedIndex() + delta;
    if (nextIdx < 0 || nextIdx >= list.length) return;

    const target = list[nextIdx];
    this.activeOriginSlug = target.slug;
    this.selectedProject.set(target);
    this.cdr.detectChanges();
    this.modalComp()?.resetScroll();
  }

  getProjectCount(tech: string): number {
    if (tech === 'all') return this.projects.length;
    return this.projects.filter((p) => p.tags.includes(tech)).length;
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

  private findCardEl(slug: string): HTMLElement | null {
    return (
      this.cardElements().find((ref) => ref.nativeElement.getAttribute('data-project-slug') === slug)
        ?.nativeElement ?? null
    );
  }

  private canUseViewTransitions(): boolean {
    if (!isPlatformBrowser(this.platformId) || prefersReducedMotion()) return false;
    return typeof (document as DocumentWithVT).startViewTransition === 'function';
  }

  private cleanupVtState() {
    if (!isPlatformBrowser(this.platformId)) return;
    const html = document.documentElement;
    html.classList.remove('project-grid-vt', 'project-morph-vt', 'project-morph-open', 'project-morph-close');
    this.modalComp()?.setMorphName('');
    this.cardElements().forEach((ref) => {
      ref.nativeElement.classList.remove('project-card-vt');
      ref.nativeElement.style.viewTransitionName = '';
    });
  }
}
