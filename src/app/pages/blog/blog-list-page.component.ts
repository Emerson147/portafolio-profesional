import {
  Component,
  ChangeDetectorRef,
  effect,
  inject,
  signal,
  computed,
  viewChildren,
  ElementRef,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../core/services/blog.service';
import { SeoService } from '../../core/services/seo.service';
import { TranslateService } from '../../core/services/translate.service';
import { BlogPost } from '../../core/data/blog.data';
import { prefersReducedMotion } from '../../core/utils/dom.util';
import { IconComponent, MaterialIconName } from '../../shared/atoms/icon/icon.component';

type ViewTransitionLike = {
  finished: Promise<void>;
  skipTransition?: () => void;
};

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => ViewTransitionLike;
};

interface TopicFilterSpec {
  id: string;
  matchTags: string[];
}

const BLOG_TOPIC_FILTERS: readonly TopicFilterSpec[] = [
  { id: 'all', matchTags: [] },
  { id: 'Angular', matchTags: ['Angular'] },
  { id: 'Spring Boot', matchTags: ['Spring Boot', 'Java'] },
  { id: 'DevOps', matchTags: ['DevOps', 'Docker', 'CI/CD'] },
];

const STATUS_ICONS: Record<BlogPost['status'], MaterialIconName> = {
  seed: 'sprout',
  growing: 'spa',
  evergreen: 'park',
};

@Component({
  selector: 'app-blog-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <main id="main-content" class="min-h-screen bg-transparent text-main">
      <!-- Open Canvas Masthead (aligned to max-w-6xl site grid) -->
      <header class="pt-10 pb-8 px-6">
        <div class="max-w-6xl mx-auto">
          <a
            routerLink="/"
            class="inline-flex items-center gap-2 font-mono text-label-md text-muted hover:text-primary transition-colors mb-6 focus-ring-m3 rounded-m3-sm"
          >
            <app-icon name="arrowBack" [size]="16" />
            <span>{{ i18n.t().blog.back }}</span>
          </a>

          <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-outline-sub/60">
            <div>
              <h1
                class="text-display-sm-emphasized md:text-display-md-emphasized text-main tracking-tight"
              >
                {{ i18n.t().blog.title }}
              </h1>
              <p class="mt-3 text-body-lg text-muted max-w-2xl leading-relaxed">
                {{ i18n.t().blog.subtitle }}
              </p>
            </div>

            <!-- Quiet Material Symbols Maturity Legend -->
            <div class="flex flex-wrap gap-2 text-[12px] text-muted font-mono">
              <span
                class="inline-flex items-center gap-1.5 rounded-[10px] bg-surface-low px-3 py-1.5"
              >
                <app-icon name="sprout" [size]="14" class="text-primary" />
                <span>{{ i18n.t().blog.status_label_seed }}</span>
              </span>
              <span
                class="inline-flex items-center gap-1.5 rounded-[10px] bg-surface-low px-3 py-1.5"
              >
                <app-icon name="spa" [size]="14" class="text-primary" />
                <span>{{ i18n.t().blog.status_label_growing }}</span>
              </span>
              <span
                class="inline-flex items-center gap-1.5 rounded-[10px] bg-surface-low px-3 py-1.5"
              >
                <app-icon name="park" [size]="14" class="text-primary" />
                <span>{{ i18n.t().blog.status_label_evergreen }}</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      <!-- Curated M3 Connected Button Group + Tonal Search -->
      <section class="px-6 pb-10">
        <div
          class="max-w-6xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
        >
          <div
            class="m3-btn-group"
            role="group"
            [attr.aria-label]="i18n.t().blog.search_label"
          >
            @for (topic of topicFilters; track topic.id) {
              @let isSelected = activeTopic() === topic.id;
              <button
                type="button"
                (click)="setActiveTopic(topic.id)"
                [attr.aria-pressed]="isSelected"
                class="m3-btn-group-item focus-ring-m3 font-mono text-label-md"
              >
                @if (isSelected) {
                  <span class="m3-btn-group-check" aria-hidden="true">
                    <app-icon name="check" [size]="15" />
                  </span>
                }
                <span>{{ topic.id === 'all' ? i18n.t().blog.all_tag : topic.id }}</span>
                <span class="m3-btn-group-badge">{{ getTopicCount(topic.id) }}</span>
              </button>
            }
          </div>

          <search class="block relative w-full lg:w-80">
            <label for="blog-search" class="sr-only">{{ i18n.t().blog.search_label }}</label>
            <app-icon
              name="search"
              [size]="18"
              class="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />
            <input
              id="blog-search"
              type="search"
              [placeholder]="i18n.t().blog.search_placeholder"
              [value]="searchQuery()"
              (input)="onSearch($event)"
              class="blog-search-input w-full min-h-11 pl-11 pr-10 py-2.5 bg-surface-low border-[1.5px] border-outline-sub hover:border-outline rounded-m3-full text-[16px] text-main placeholder:text-muted/65 transition-[border-color,box-shadow,background-color] duration-200"
            />
            @if (searchQuery()) {
              <button
                type="button"
                (click)="clearSearch()"
                [attr.aria-label]="i18n.t().blog.clear_search"
                class="focus-ring-m3 absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-m3-full flex items-center justify-center text-muted hover:text-main hover:bg-surface-box cursor-pointer transition-colors"
              >
                <app-icon name="x" [size]="15" />
              </button>
            }
          </search>
        </div>
      </section>

      <!-- Balanced Bento Posts Grid (Featured Full-Width + 3 Columns Below) -->
      <section class="px-6 pb-20">
        <div class="max-w-6xl mx-auto">
          @if (filteredPosts().length === 0) {
            <div class="text-center py-20 rounded-[28px] bg-surface-low">
              <p class="text-body-lg text-muted font-mono">
                {{ i18n.t().blog.no_results }}
              </p>
            </div>
          } @else {
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (post of filteredPosts(); track post.slug; let i = $index) {
                @let isFeatured = i === 0 && activeTopic() === 'all' && !searchQuery().trim() && filteredPosts().length >= 4;
                <article
                  #blogCardEl
                  [attr.data-blog-slug]="post.slug"
                  class="blog-card card-tonal rounded-[28px] overflow-hidden flex flex-col justify-between group min-w-0"
                  [class.md:col-span-2]="isFeatured"
                  [class.lg:col-span-3]="isFeatured"
                >
                  @if (isFeatured) {
                    <!-- Featured Wide Editorial Guide -->
                    <div
                      class="p-5 sm:p-9 grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] gap-6 lg:gap-9 items-stretch flex-1"
                    >
                      <div class="flex flex-col justify-between gap-5 min-w-0">
                        <div class="space-y-4">
                          <div
                            class="flex flex-wrap items-center gap-2.5 font-mono text-label-md text-muted"
                          >
                            <span
                              class="inline-flex items-center gap-1.5 text-primary font-semibold"
                            >
                              <app-icon [name]="getStatusIcon(post.status)" [size]="15" />
                              <span>{{ i18n.t().blog.featured_badge }}</span>
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{{ getStatusLabel(post.status) }}</span>
                          </div>

                          <h2
                            class="text-headline-sm-emphasized md:text-headline-md-emphasized text-main group-hover:text-primary transition-colors tracking-tight"
                          >
                            {{ post.title }}
                          </h2>

                          <p class="text-body-md text-muted leading-relaxed max-w-[60ch]">
                            {{ post.excerpt }}
                          </p>
                        </div>

                        <div class="flex flex-wrap gap-2">
                          @for (tag of post.tags; track tag) {
                            <span
                              class="font-mono text-[12px] text-main/80 bg-surface px-2.5 py-1 rounded-[8px]"
                            >
                              {{ tag }}
                            </span>
                          }
                        </div>
                      </div>

                      <div
                        class="rounded-[20px] bg-surface-box/85 p-5 sm:p-6 flex flex-col justify-between gap-5 min-w-0"
                      >
                        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono">
                          <div>
                            <p class="text-[11.5px] text-muted mb-1">
                              {{ i18n.t().blog.reading_label }}
                            </p>
                            <p class="text-title-md-emphasized text-main tabular-nums">
                              {{ post.readTime }} min
                            </p>
                          </div>
                          <div>
                            <p class="text-[11.5px] text-muted mb-1">
                              {{ i18n.t().blog.maturity_label }}
                            </p>
                            <p class="text-title-md-emphasized text-primary">
                              {{ getStatusLabel(post.status) }}
                            </p>
                          </div>
                          <div>
                            <p class="text-[11.5px] text-muted mb-1">
                              {{ i18n.t().blog.published_label }}
                            </p>
                            <p class="text-body-sm text-main font-semibold pt-0.5">
                              {{ formatDate(post.date) }}
                            </p>
                          </div>
                        </div>

                        <p class="text-[13px] text-muted leading-relaxed">
                          {{ getStatusSummary(post.status) }}
                        </p>

                        <div class="flex items-center justify-end pt-4 border-t border-outline-sub/45">
                          <span
                            class="font-mono text-label-md text-primary font-semibold inline-flex items-center gap-1.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          >
                            <span>{{ i18n.t().blog.read }}</span>
                            <app-icon name="arrowUpRight" [size]="15" />
                          </span>
                        </div>
                      </div>
                    </div>
                  } @else {
                    <!-- Balanced Article Card -->
                    <div class="p-7 flex flex-col justify-between gap-5 flex-1">
                      <div>
                        <div
                          class="flex items-center justify-between gap-2 mb-4 font-mono text-label-md text-muted"
                        >
                          <span class="inline-flex items-center gap-1.5 text-primary font-semibold">
                            <app-icon [name]="getStatusIcon(post.status)" [size]="15" />
                            <span>{{ getStatusLabel(post.status) }}</span>
                          </span>
                          <span class="tabular-nums">{{ post.readTime }} {{ i18n.t().blog.read_time }}</span>
                        </div>

                        <h2
                          class="text-title-lg-emphasized text-main mb-2.5 group-hover:text-primary transition-colors leading-snug"
                        >
                          {{ post.title }}
                        </h2>

                        <p class="text-body-md text-muted leading-relaxed line-clamp-3 mb-4">
                          {{ post.excerpt }}
                        </p>

                        <div class="flex flex-wrap gap-1.5">
                          @for (tag of post.tags.slice(0, 3); track tag) {
                            <span
                              class="font-mono text-[11.5px] text-main/80 bg-surface px-2.5 py-0.5 rounded-[7px]"
                            >
                              {{ tag }}
                            </span>
                          }
                        </div>
                      </div>

                      <div
                        class="flex items-center justify-between pt-4 border-t border-outline-sub/55 font-mono text-label-md"
                      >
                        <span class="text-muted">{{ formatDate(post.date) }}</span>
                        <span
                          class="text-primary font-semibold inline-flex items-center gap-1 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        >
                          <span>{{ i18n.t().blog.read }}</span>
                          <app-icon name="arrowUpRight" [size]="14" />
                        </span>
                      </div>
                    </div>
                  }

                  <a
                    [routerLink]="['/blog', post.slug]"
                    class="focus-ring-m3 absolute inset-0 rounded-[28px]"
                    [attr.aria-label]="post.title"
                  ></a>
                </article>
              }
            </div>

            <p class="text-center font-mono text-label-md text-muted mt-10">
              {{ filteredPosts().length }}
              {{
                filteredPosts().length === 1
                  ? i18n.t().blog.count_singular
                  : i18n.t().blog.count_plural
              }}
            </p>
          }
        </div>
      </section>
    </main>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .blog-search-input:focus-visible {
        outline: 2px solid transparent;
        border-color: var(--md-sys-color-primary);
        border-radius: var(--md-sys-shape-corner-full);
        box-shadow: 0 0 0 3px color-mix(in oklab, var(--md-sys-color-primary) 22%, transparent);
      }

      .line-clamp-3 {
        display: -webkit-box;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
    `,
  ],
})
export class BlogListPageComponent implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private cdr = inject(ChangeDetectorRef);
  private blogService = inject(BlogService);
  private seo = inject(SeoService);
  i18n = inject(TranslateService);

  private cardElements = viewChildren<ElementRef<HTMLElement>>('blogCardEl');
  private activeTransition: ViewTransitionLike | null = null;

  readonly topicFilters = BLOG_TOPIC_FILTERS;

  allPosts = signal<BlogPost[]>([]);
  activeTopic = signal<string>('all');
  searchQuery = signal<string>('');

  constructor() {
    effect(() => {
      const lang = this.i18n.lang();
      const seo = this.i18n.t().seo;
      this.seo.update({
        title: seo.blog_title,
        description: seo.blog_description,
        type: 'website',
        locale: lang === 'es' ? 'es_PE' : 'en_US',
      });
    });
  }

  filteredPosts = computed(() => {
    const topicId = this.activeTopic();
    const query = this.searchQuery().toLowerCase().trim();
    const topic = this.topicFilters.find((f) => f.id === topicId);

    let posts = this.allPosts();
    if (topic && topic.matchTags.length > 0) {
      posts = posts.filter((p) =>
        p.tags.some((t) => topic.matchTags.some((m) => m.toLowerCase() === t.toLowerCase())),
      );
    }
    if (query) {
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.excerpt.toLowerCase().includes(query) ||
          p.tags.some((t) => t.toLowerCase().includes(query)),
      );
    }
    return posts;
  });

  ngOnInit() {
    this.allPosts.set(this.blogService.getAll());
  }

  ngOnDestroy() {
    this.activeTransition?.skipTransition?.();
    if (isPlatformBrowser(this.platformId)) {
      document.documentElement.classList.remove('project-grid-vt');
    }
  }

  setActiveTopic(topicId: string) {
    if (this.activeTopic() === topicId) return;

    const canVt =
      isPlatformBrowser(this.platformId) &&
      !prefersReducedMotion() &&
      typeof (document as DocumentWithVT).startViewTransition === 'function';

    if (!canVt) {
      this.activeTopic.set(topicId);
      return;
    }

    this.activeTransition?.skipTransition?.();
    const doc = document as DocumentWithVT;
    const html = document.documentElement;
    html.classList.add('project-grid-vt');

    const assignNames = () => {
      this.cardElements().forEach((ref) => {
        const el = ref.nativeElement;
        const slug = el.getAttribute('data-blog-slug');
        if (slug) {
          el.classList.add('project-card-vt');
          el.style.viewTransitionName = `blog-card-${slug}`;
        }
      });
    };

    assignNames();

    const transition = doc.startViewTransition!(() => {
      this.activeTopic.set(topicId);
      this.cdr.detectChanges();
      assignNames();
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

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  clearSearch() {
    this.searchQuery.set('');
  }

  getTopicCount(topicId: string): number {
    if (topicId === 'all') return this.allPosts().length;
    const topic = this.topicFilters.find((f) => f.id === topicId);
    if (!topic) return 0;
    return this.allPosts().filter((p) =>
      p.tags.some((t) => topic.matchTags.some((m) => m.toLowerCase() === t.toLowerCase())),
    ).length;
  }

  getStatusIcon(status: BlogPost['status']): MaterialIconName {
    return STATUS_ICONS[status];
  }

  getStatusSummary(status: BlogPost['status']): string {
    switch (status) {
      case 'seed':
        return this.i18n.t().blog.status_seed;
      case 'growing':
        return this.i18n.t().blog.status_growing;
      case 'evergreen':
        return this.i18n.t().blog.status_evergreen;
    }
  }

  getStatusLabel(status: BlogPost['status']): string {
    switch (status) {
      case 'seed':
        return this.i18n.t().blog.status_label_seed;
      case 'growing':
        return this.i18n.t().blog.status_label_growing;
      case 'evergreen':
        return this.i18n.t().blog.status_label_evergreen;
    }
  }

  formatDate(dateStr: string): string {
    const locale = this.i18n.lang() === 'es' ? 'es-PE' : 'en-US';
    return new Date(dateStr).toLocaleDateString(locale, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
