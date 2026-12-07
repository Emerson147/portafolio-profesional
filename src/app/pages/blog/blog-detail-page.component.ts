import {
  Component,
  inject,
  signal,
  computed,
  effect,
  untracked,
  viewChild,
  ElementRef,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
  HostListener,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { BlogService } from '../../core/services/blog.service';
import { BlogPost } from '../../core/data/blog.data';
import { MarkdownService } from '../../core/services/markdown.service';
import { SeoService } from '../../core/services/seo.service';
import { TranslateService } from '../../core/services/translate.service';
import { prefersReducedMotion } from '../../core/utils/dom.util';
import { IconComponent, MaterialIconName } from '../../shared/atoms/icon/icon.component';

interface TocItem {
  id: string;
  text: string;
}

const STATUS_ICONS: Record<BlogPost['status'], MaterialIconName> = {
  seed: 'sprout',
  growing: 'spa',
  evergreen: 'park',
};

@Component({
  selector: 'app-blog-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="min-h-screen bg-transparent text-main">
      <!-- Reading Progress Bar -->
      <div
        class="fixed top-0 left-0 h-[3px] bg-primary z-50 transition-[width] duration-150 ease-out"
        [style.width.%]="readingProgress()"
        aria-hidden="true"
      ></div>

      @if (post()) {
        <!-- Open Article Header aligned to max-w-6xl -->
        <header class="pt-10 pb-10 px-6">
          <div class="max-w-6xl mx-auto pb-10 border-b border-outline-sub/60">
            <nav
              aria-label="Breadcrumb"
              class="flex items-center gap-2 font-mono text-label-md text-muted mb-7"
            >
              <a routerLink="/" class="hover:text-primary transition-colors">
                {{ i18n.t().blog.breadcrumb_portfolio }}
              </a>
              <span aria-hidden="true">/</span>
              <a routerLink="/blog" class="hover:text-primary transition-colors">
                {{ i18n.t().blog.breadcrumb_garden }}
              </a>
              <span aria-hidden="true">/</span>
              <span class="text-main truncate max-w-[240px]">{{ post()!.slug }}</span>
            </nav>

            <div class="flex items-center gap-3.5 mb-4 flex-wrap font-mono text-label-md text-muted">
              <span class="inline-flex items-center gap-1.5 text-primary font-semibold">
                <app-icon [name]="getStatusIcon(post()!.status)" [size]="16" />
                <span>{{ getStatusLabel(post()!.status) }}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span class="tabular-nums">{{ post()!.readTime }} {{ i18n.t().blog.read_time }}</span>
              <span aria-hidden="true">·</span>
              <span>{{ formatDate(post()!.date) }}</span>
            </div>

            <h1
              class="text-display-sm-emphasized md:text-display-md-emphasized text-main tracking-tight mb-5 max-w-4xl"
            >
              {{ post()!.title }}
            </h1>

            <p class="text-body-lg text-muted leading-relaxed mb-6 max-w-3xl">
              {{ post()!.excerpt }}
            </p>

            <div class="flex flex-wrap gap-2">
              @for (tag of post()!.tags; track tag) {
                <span class="font-mono text-[12px] text-main/85 bg-surface-low px-3 py-1 rounded-[8px]">
                  {{ tag }}
                </span>
              }
            </div>
          </div>
        </header>

        <!-- Reading Content + Sticky Table of Contents -->
        <main id="main-content" class="px-6 pb-20">
          <div
            class="max-w-6xl mx-auto"
            [class.grid]="tocItems().length > 0"
            [class.grid-cols-1]="tocItems().length > 0"
            [class.lg:grid-cols-[minmax(0,1fr)_260px]]="tocItems().length > 0"
            [class.gap-12]="tocItems().length > 0"
            [class.items-start]="tocItems().length > 0"
          >
            <div class="min-w-0">
              @if (tocItems().length > 0) {
                <details class="lg:hidden rounded-[20px] bg-surface-low p-4 mb-8">
                  <summary
                    class="font-mono text-label-md font-semibold text-main cursor-pointer flex items-center gap-2 list-none"
                  >
                    <app-icon name="toc" [size]="17" class="text-primary" />
                    <span>{{ i18n.t().blog.toc_title }}</span>
                  </summary>
                  <nav class="mt-3 pt-3 border-t border-outline-sub/50 space-y-1.5">
                    @for (item of tocItems(); track item.id) {
                      <button
                        type="button"
                        (click)="scrollToHeading(item.id)"
                        class="block w-full text-left font-mono text-[12.5px] py-1 px-2 rounded-[8px] text-muted hover:text-primary cursor-pointer transition-colors"
                      >
                        {{ item.text }}
                      </button>
                    }
                  </nav>
                </details>
              }

              <div #proseHost class="prose-zen max-w-3xl" [innerHTML]="safeContent()"></div>

              <!-- Article Footer Controls + Prev / Next -->
              <div class="max-w-3xl mt-14 pt-8 border-t border-outline-sub/60 space-y-8">
                <div class="flex flex-wrap items-center justify-between gap-4">
                  <a routerLink="/blog" class="btn-m3 btn-m3-outlined focus-ring-m3">
                    <app-icon name="arrowBack" [size]="16" />
                    <span>{{ i18n.t().blog.back_garden }}</span>
                  </a>
                  <span class="font-mono text-label-md text-muted truncate max-w-full">{{ post()!.slug }}</span>
                </div>

                @if (prevPost() || nextPost()) {
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    @if (prevPost(); as prev) {
                      <a
                        [routerLink]="['/blog', prev.slug]"
                        class="card-tonal state-layer focus-ring-m3 p-5 rounded-[20px] no-underline group flex flex-col justify-between gap-2 min-w-0"
                      >
                        <span class="inline-flex items-center gap-1.5 font-mono text-label-sm text-muted">
                          <app-icon name="arrowBack" [size]="14" />
                          <span>{{ i18n.t().blog.prev_article }}</span>
                        </span>
                        <span
                          class="text-title-sm-emphasized text-main group-hover:text-primary transition-colors line-clamp-2"
                        >
                          {{ prev.title }}
                        </span>
                      </a>
                    } @else {
                      <div class="hidden sm:block"></div>
                    }

                    @if (nextPost(); as next) {
                      <a
                        [routerLink]="['/blog', next.slug]"
                        class="card-tonal state-layer focus-ring-m3 p-5 rounded-[20px] no-underline group flex flex-col justify-between gap-2 sm:text-right sm:items-end min-w-0"
                      >
                        <span class="inline-flex items-center gap-1.5 font-mono text-label-sm text-muted">
                          <span>{{ i18n.t().blog.next_article }}</span>
                          <app-icon name="arrowRight" [size]="14" />
                        </span>
                        <span
                          class="text-title-sm-emphasized text-main group-hover:text-primary transition-colors line-clamp-2"
                        >
                          {{ next.title }}
                        </span>
                      </a>
                    }
                  </div>
                }

                @if (relatedPosts().length > 0) {
                  <div class="pt-4">
                    <h2 class="text-title-md-emphasized text-main mb-4">
                      {{ i18n.t().blog.related }}
                    </h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      @for (related of relatedPosts(); track related.slug) {
                        <a
                          [routerLink]="['/blog', related.slug]"
                          class="card-tonal state-layer focus-ring-m3 p-5 sm:p-6 rounded-[20px] no-underline group min-w-0"
                        >
                          <h3
                            class="text-title-md-emphasized text-main group-hover:text-primary transition-colors leading-snug"
                          >
                            {{ related.title }}
                          </h3>
                          <p class="font-mono text-label-md text-muted mt-2">
                            {{ related.readTime }} {{ i18n.t().blog.read_time }}
                          </p>
                        </a>
                      }
                    </div>
                  </div>
                }
              </div>
            </div>

            <!-- Sticky Desktop TOC -->
            @if (tocItems().length > 0) {
              <aside class="hidden lg:block sticky top-24">
                <div class="rounded-[24px] bg-surface-low p-5 space-y-3">
                  <div class="flex items-center gap-2 font-mono text-label-md font-semibold text-main">
                    <app-icon name="toc" [size]="17" class="text-primary" />
                    <span>{{ i18n.t().blog.toc_title }}</span>
                  </div>
                  <nav [attr.aria-label]="i18n.t().blog.toc_title" class="space-y-1">
                    @for (item of tocItems(); track item.id) {
                      @let isCurrent = activeHeadingId() === item.id;
                      <button
                        type="button"
                        (click)="scrollToHeading(item.id)"
                        class="focus-ring-m3 block w-full text-left font-mono text-[12.5px] leading-snug px-3 py-1.5 rounded-[10px] cursor-pointer transition-colors duration-150"
                        [class.bg-surface]="isCurrent"
                        [class.text-primary]="isCurrent"
                        [class.font-semibold]="isCurrent"
                        [class.text-muted]="!isCurrent"
                        [class.hover:text-main]="!isCurrent"
                      >
                        {{ item.text }}
                      </button>
                    }
                  </nav>
                </div>
              </aside>
            }
          </div>
        </main>

        @if (showScrollTop()) {
          <button
            type="button"
            (click)="scrollToTop()"
            class="btn-m3 btn-m3-filled focus-ring-m3 fixed bottom-6 right-6 z-40 w-11 h-11 p-0 shadow-m3-level2"
            [attr.aria-label]="i18n.t().blog.scroll_top"
          >
            <app-icon name="arrowUpward" [size]="20" />
          </button>
        }
      } @else if (notFound()) {
        <main
          id="main-content"
          class="flex flex-col items-center justify-center min-h-[70vh] text-center px-6"
        >
          <h1 class="text-headline-lg-emphasized text-main mb-3">
            {{ i18n.t().blog.not_found_title }}
          </h1>
          <p class="text-body-md text-muted mb-8 font-mono">
            {{ i18n.t().blog.not_found_body }}
          </p>
          <a routerLink="/blog" class="btn-m3 btn-m3-filled focus-ring-m3">
            {{ i18n.t().blog.not_found_cta }}
          </a>
        </main>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .line-clamp-2 {
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      :host ::ng-deep .prose-zen {
        color: var(--md-sys-color-on-surface-variant);
        line-height: 1.75;
        font-size: 1rem;
      }
      :host ::ng-deep .prose-zen h2 {
        font-size: 1.5rem;
        font-weight: 700;
        color: var(--md-sys-color-on-surface);
        margin-top: 2.5rem;
        margin-bottom: 1rem;
        padding-bottom: 0.5rem;
        border-bottom: 1px solid var(--md-sys-color-outline-variant);
        scroll-margin-top: 6rem;
      }
      :host ::ng-deep .prose-zen h3 {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--md-sys-color-on-surface);
        margin-top: 2rem;
        margin-bottom: 0.75rem;
        scroll-margin-top: 6rem;
      }
      :host ::ng-deep .prose-zen p {
        margin-bottom: 1.25rem;
      }
      :host ::ng-deep .prose-zen ul,
      :host ::ng-deep .prose-zen ol {
        margin-bottom: 1.25rem;
        padding-left: 1.5rem;
      }
      :host ::ng-deep .prose-zen ul {
        list-style-type: disc;
      }
      :host ::ng-deep .prose-zen ol {
        list-style-type: decimal;
      }
      :host ::ng-deep .prose-zen li {
        margin-bottom: 0.45rem;
      }
      :host ::ng-deep .prose-zen strong {
        color: var(--md-sys-color-on-surface);
        font-weight: 600;
      }
      :host ::ng-deep .prose-zen code {
        font-family: var(--md-ref-typeface-mono);
        font-size: 0.85rem;
        background: var(--md-sys-color-surface-container);
        color: var(--md-sys-color-primary);
        padding: 0.15rem 0.4rem;
        border-radius: var(--md-sys-shape-corner-extra-small);
        word-break: break-word;
      }
      :host ::ng-deep .prose-zen pre {
        position: relative;
        background: var(--md-ref-palette-neutral17);
        color: var(--md-ref-palette-neutral92);
        padding: 2.5rem 1.25rem 1.25rem;
        border-radius: var(--md-sys-shape-corner-large);
        overflow-x: auto;
        margin-bottom: 1.5rem;
        font-size: 0.85rem;
        line-height: 1.65;
      }
      :host ::ng-deep .prose-zen .prose-copy-btn {
        position: absolute;
        top: 0.625rem;
        right: 0.75rem;
        font-family: var(--md-ref-typeface-mono);
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--md-ref-palette-neutral92);
        background: color-mix(in oklab, var(--md-ref-palette-neutral92) 12%, transparent);
        border: 1px solid color-mix(in oklab, var(--md-ref-palette-neutral92) 20%, transparent);
        border-radius: 9999px;
        padding: 0.25rem 0.75rem;
        cursor: pointer;
        transition: background-color 150ms ease, color 150ms ease;
      }
      :host ::ng-deep .prose-zen .prose-copy-btn:hover {
        background: color-mix(in oklab, var(--md-ref-palette-neutral92) 22%, transparent);
      }
      :host ::ng-deep .prose-zen pre code {
        background: transparent;
        color: inherit;
        padding: 0;
        font-size: inherit;
      }
      :host ::ng-deep .prose-zen blockquote {
        border-left: 3px solid var(--md-sys-color-primary);
        padding-left: 1rem;
        margin: 1.5rem 0;
        font-style: italic;
        color: var(--md-sys-color-on-surface-variant);
      }
      :host ::ng-deep .prose-zen a {
        color: var(--md-sys-color-primary);
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      :host ::ng-deep .prose-zen table {
        width: 100%;
        border-collapse: collapse;
        margin-bottom: 1.5rem;
        font-size: 0.875rem;
      }
      :host ::ng-deep .prose-zen th {
        text-align: left;
        padding: 0.625rem 0.75rem;
        border-bottom: 2px solid var(--md-sys-color-outline);
        font-weight: 600;
        color: var(--md-sys-color-on-surface);
      }
      :host ::ng-deep .prose-zen td {
        padding: 0.625rem 0.75rem;
        border-bottom: 1px solid var(--md-sys-color-outline-variant);
      }
      :host ::ng-deep .prose-zen hr {
        border: none;
        border-top: 1px solid var(--md-sys-color-outline-variant);
        margin: 2rem 0;
      }
    `,
  ],
})
export class BlogDetailPageComponent implements OnInit, OnDestroy {
  private blogService = inject(BlogService);
  private route = inject(ActivatedRoute);
  private sanitizer = inject(DomSanitizer);
  private markdownService = inject(MarkdownService);
  private platformId = inject(PLATFORM_ID);
  private seo = inject(SeoService);
  i18n = inject(TranslateService);

  private proseHostRef = viewChild<ElementRef<HTMLElement>>('proseHost');

  post = signal<BlogPost | null>(null);
  notFound = signal(false);
  safeContent = signal<SafeHtml>('');
  relatedPosts = signal<BlogPost[]>([]);
  tocItems = signal<TocItem[]>([]);
  activeHeadingId = signal<string>('');
  readingProgress = signal(0);
  showScrollTop = signal(false);

  private paramSub?: Subscription;
  private destroyed = false;

  orderedPosts = computed(() => this.blogService.getAll());

  prevPost = computed(() => {
    const slug = this.post()?.slug;
    const list = this.orderedPosts();
    const idx = list.findIndex((p) => p.slug === slug);
    return idx > 0 ? list[idx - 1] : null;
  });

  nextPost = computed(() => {
    const slug = this.post()?.slug;
    const list = this.orderedPosts();
    const idx = list.findIndex((p) => p.slug === slug);
    return idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
  });

  constructor() {
    effect(() => {
      const content = this.safeContent();
      const host = this.proseHostRef()?.nativeElement;
      if (!isPlatformBrowser(this.platformId) || !content || !host) return;
      untracked(() => {
        if (!this.destroyed) {
          this.enhanceProseDom(host);
        }
      });
    });

    effect(() => {
      const lang = this.i18n.lang();
      const locale = lang === 'es' ? 'es_PE' : 'en_US';
      const current = this.post();

      if (current) {
        this.seo.update({
          title: `${current.title} — MigatteDev`,
          description: current.excerpt,
          type: 'article',
          locale,
        });
      } else if (this.notFound()) {
        const t = this.i18n.t();
        this.seo.update({
          title: `${t.blog.not_found_title} — MigatteDev`,
          description: t.seo.blog_description,
          type: 'website',
          locale,
        });
      }
    });
  }

  ngOnInit() {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.loadPost(slug);
    });
  }

  ngOnDestroy() {
    this.destroyed = true;
    this.paramSub?.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll() {
    if (!isPlatformBrowser(this.platformId)) return;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    this.readingProgress.set(docHeight > 0 ? Math.min((scrolled / docHeight) * 100, 100) : 0);
    this.showScrollTop.set(scrolled > 600);

    const items = this.tocItems();
    if (items.length > 0) {
      let current = items[0].id;
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = item.id;
        }
      }
      this.activeHeadingId.set(current);
    }
  }

  scrollToTop() {
    if (!isPlatformBrowser(this.platformId)) return;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  scrollToHeading(id: string) {
    if (!isPlatformBrowser(this.platformId)) return;
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    this.activeHeadingId.set(id);
  }

  private loadPost(slug: string | null) {
    if (!slug) {
      this.resetNotFound();
      return;
    }

    const found = this.blogService.getBySlug(slug);
    if (!found) {
      this.resetNotFound();
      return;
    }

    this.notFound.set(false);
    this.post.set(found);
    this.readingProgress.set(0);

    const html = this.markdownService.parse(found.content);
    this.safeContent.set(this.sanitizer.bypassSecurityTrustHtml(html));

    const related = this.blogService
      .getAll()
      .filter((p) => p.slug !== slug && p.tags.some((t) => found.tags.includes(t)))
      .slice(0, 2);
    this.relatedPosts.set(related);

    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  private enhanceProseDom(host: HTMLElement) {
    const headings = Array.from(host.querySelectorAll('h2'));
    const toc: TocItem[] = headings.map((h2, idx) => {
      const id = `section-${idx + 1}`;
      h2.id = id;
      return { id, text: (h2.textContent ?? '').trim() };
    });
    this.tocItems.set(toc);
    this.activeHeadingId.set(toc[0]?.id ?? '');

    const preBlocks = Array.from(host.querySelectorAll('pre'));
    preBlocks.forEach((pre) => {
      if (pre.querySelector('.prose-copy-btn')) return;
      const codeText = pre.querySelector('code')?.textContent ?? pre.textContent ?? '';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'prose-copy-btn focus-ring-m3';
      btn.textContent = this.i18n.t().blog.copy_code;
      btn.addEventListener('click', async () => {
        try {
          await navigator.clipboard?.writeText(codeText);
        } catch {
          // Ignore clipboard permissions in sandboxed contexts
        }
        btn.textContent = this.i18n.t().blog.copied_code;
        setTimeout(() => {
          if (!this.destroyed) {
            btn.textContent = this.i18n.t().blog.copy_code;
          }
        }, 1800);
      });
      pre.appendChild(btn);
    });
  }

  private resetNotFound() {
    this.post.set(null);
    this.safeContent.set('');
    this.relatedPosts.set([]);
    this.tocItems.set([]);
    this.activeHeadingId.set('');
    this.readingProgress.set(0);
    this.notFound.set(true);
  }

  getStatusIcon(status: BlogPost['status']): MaterialIconName {
    return STATUS_ICONS[status];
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
      month: 'long',
      day: 'numeric',
    });
  }
}
