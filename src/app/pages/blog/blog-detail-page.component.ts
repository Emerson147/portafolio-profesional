import {
  Component,
  inject,
  signal,
  OnInit,
  OnDestroy,
  PLATFORM_ID,
  HostListener,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { BlogService } from '../../core/services/blog.service';
import { BlogPost } from '../../core/data/blog.data';
import { MarkdownService } from '../../core/services/markdown.service';
import { TranslateService } from '../../core/services/translate.service';
import { prefersReducedMotion } from '../../core/utils/dom.util';
import { IconComponent } from '../../shared/atoms/icon/icon.component';

@Component({
  selector: 'app-blog-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <div class="min-h-screen bg-surface text-main">
      <!-- Reading Progress Bar -->
      <div
        class="fixed top-0 left-0 h-[3px] bg-primary z-50 transition-[width] duration-150 ease-out"
        [style.width.%]="readingProgress()"
        aria-hidden="true"
      ></div>

      @if (post()) {
        <header class="pt-10 pb-12 px-6 border-b border-outline-sub/60 bg-surface-low/80">
          <div class="max-w-3xl mx-auto">
            <nav
              aria-label="Breadcrumb"
              class="flex items-center gap-2 font-mono text-label-md text-muted mb-8"
            >
              <a routerLink="/" class="hover:text-primary transition-colors">
                {{ i18n.t().blog.breadcrumb_portfolio }}
              </a>
              <span aria-hidden="true">/</span>
              <a routerLink="/blog" class="hover:text-primary transition-colors">
                {{ i18n.t().blog.breadcrumb_garden }}
              </a>
              <span aria-hidden="true">/</span>
              <span class="text-main truncate max-w-[220px]">{{ post()!.slug }}</span>
            </nav>

            <div class="flex items-center gap-4 mb-5 flex-wrap font-mono text-label-md text-muted">
              <span class="text-primary font-semibold">
                {{ getStatusEmoji(post()!.status) }} {{ getStatusLabel(post()!.status) }}
              </span>
              <span aria-hidden="true">·</span>
              <span>{{ post()!.readTime }} {{ i18n.t().blog.read_time }}</span>
              <span aria-hidden="true">·</span>
              <span>{{ formatDate(post()!.date) }}</span>
            </div>

            <h1 class="text-display-sm-emphasized md:text-display-md-emphasized text-main tracking-tight mb-5">
              {{ post()!.title }}
            </h1>

            <p class="text-body-lg text-muted leading-relaxed mb-6">
              {{ post()!.excerpt }}
            </p>

            <p class="font-mono text-label-md text-muted">
              {{ post()!.tags.join(' · ') }}
            </p>
          </div>
        </header>

        <main id="main-content" class="px-6 py-12 md:py-16">
          <div class="max-w-3xl mx-auto">
            <div class="prose-zen" [innerHTML]="safeContent()"></div>

            <div
              class="mt-14 pt-8 border-t border-outline-sub flex flex-wrap items-center justify-between gap-4"
            >
              <a
                routerLink="/blog"
                class="btn-m3 btn-m3-outlined focus-ring-m3"
              >
                {{ i18n.t().blog.back_garden }}
              </a>
              <span class="font-mono text-label-md text-muted">{{ post()!.slug }}</span>
            </div>

            @if (relatedPosts().length > 0) {
              <div class="mt-14">
                <h2 class="text-title-md-emphasized text-main mb-5">
                  {{ i18n.t().blog.related }}
                </h2>
                <div class="grid sm:grid-cols-2 gap-4">
                  @for (related of relatedPosts(); track related.slug) {
                    <a
                      [routerLink]="['/blog', related.slug]"
                      class="card-tonal state-layer focus-ring-m3 p-6 rounded-[20px] no-underline group"
                    >
                      <h3 class="text-title-md-emphasized text-main group-hover:text-primary transition-colors leading-snug">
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
        <main id="main-content" class="flex flex-col items-center justify-center min-h-[70vh] text-center px-6">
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
      }
      :host ::ng-deep .prose-zen h3 {
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--md-sys-color-on-surface);
        margin-top: 2rem;
        margin-bottom: 0.75rem;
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
        background: var(--md-ref-palette-neutral17);
        color: var(--md-ref-palette-neutral92);
        padding: 1.25rem;
        border-radius: var(--md-sys-shape-corner-large);
        overflow-x: auto;
        margin-bottom: 1.5rem;
        font-size: 0.85rem;
        line-height: 1.65;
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
  private meta = inject(Meta);
  private titleService = inject(Title);
  i18n = inject(TranslateService);

  post = signal<BlogPost | null>(null);
  notFound = signal(false);
  safeContent = signal<SafeHtml>('');
  relatedPosts = signal<BlogPost[]>([]);
  readingProgress = signal(0);
  showScrollTop = signal(false);
  private paramSub?: Subscription;

  ngOnInit() {
    this.paramSub = this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      this.loadPost(slug);
    });
  }

  ngOnDestroy() {
    this.paramSub?.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll() {
    if (!isPlatformBrowser(this.platformId)) return;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = window.scrollY;
    this.readingProgress.set(docHeight > 0 ? Math.min((scrolled / docHeight) * 100, 100) : 0);
    this.showScrollTop.set(scrolled > 600);
  }

  scrollToTop() {
    if (!isPlatformBrowser(this.platformId)) return;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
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

    this.titleService.setTitle(`${found.title} — MigatteDev`);
    this.meta.updateTag({ name: 'description', content: found.excerpt });
    this.meta.updateTag({ property: 'og:title', content: found.title });
    this.meta.updateTag({ property: 'og:description', content: found.excerpt });
    this.meta.updateTag({ property: 'og:type', content: 'article' });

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

  private resetNotFound() {
    this.post.set(null);
    this.safeContent.set('');
    this.relatedPosts.set([]);
    this.readingProgress.set(0);
    this.notFound.set(true);
    this.titleService.setTitle(`${this.i18n.t().blog.not_found_title} — MigatteDev`);
  }

  getStatusEmoji(status: BlogPost['status']): string {
    switch (status) {
      case 'seed':
        return '🌱';
      case 'growing':
        return '🌿';
      case 'evergreen':
        return '🌲';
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
      month: 'long',
      day: 'numeric',
    });
  }
}
