import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BlogService } from '../../core/services/blog.service';
import { TranslateService } from '../../core/services/translate.service';
import { BlogPost } from '../../core/data/blog.data';
import { IconComponent } from '../../shared/atoms/icon/icon.component';

@Component({
  selector: 'app-blog-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink, IconComponent],
  template: `
    <main id="main-content" class="min-h-screen bg-surface text-main">
      <!-- Masthead (direct to content, no hero banner) -->
      <header class="pt-10 pb-8 px-6 border-b border-outline-sub/60">
        <div class="max-w-5xl mx-auto">
          <a
            routerLink="/"
            class="inline-flex items-center gap-2 font-mono text-label-md text-muted hover:text-primary transition-colors mb-6 focus-ring-m3 rounded-m3-sm"
          >
            <app-icon name="arrowBack" [size]="16" />
            {{ i18n.t().blog.back }}
          </a>

          <h1 class="text-display-sm-emphasized md:text-display-md-emphasized text-main tracking-tight">
            {{ i18n.t().blog.title }}
          </h1>
          <p class="mt-3 text-body-lg text-muted max-w-2xl leading-relaxed">
            {{ i18n.t().blog.subtitle }}
          </p>

          <!-- Legend -->
          <div class="flex flex-wrap gap-5 mt-6 text-body-sm text-muted font-mono">
            <span>🌱 {{ i18n.t().blog.status_seed }}</span>
            <span>🌿 {{ i18n.t().blog.status_growing }}</span>
            <span>🌲 {{ i18n.t().blog.status_evergreen }}</span>
          </div>
        </div>
      </header>

      <!-- Filters & Search -->
      <div class="px-6 py-7 border-b border-outline-sub/60 bg-surface-low/50">
        <div class="max-w-5xl mx-auto space-y-5">
          <search class="block relative max-w-md">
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
              class="w-full min-h-11 pl-11 pr-4 py-2.5 bg-surface-lowest border border-outline-sub/80 rounded-m3-full text-body-md text-main placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors duration-200"
            />
          </search>

          <!-- Clean Individual M3 Tag Filters (avoids bloated multi-row outer cage) -->
          <div
            class="flex flex-wrap gap-2"
            role="group"
            [attr.aria-label]="i18n.t().blog.search_label"
          >
            <button
              type="button"
              (click)="setActiveTag(null)"
              [attr.aria-pressed]="activeTag() === null"
              class="m3-tag-pill state-layer focus-ring-m3 min-h-9 px-4 font-mono text-label-md cursor-pointer"
              [class.bg-primary]="activeTag() === null"
              [class.text-on-primary]="activeTag() === null"
              [class.rounded-m3-full]="activeTag() === null"
              [class.font-semibold]="activeTag() === null"
              [class.bg-surface-low]="activeTag() !== null"
              [class.text-muted]="activeTag() !== null"
              [class.hover:text-main]="activeTag() !== null"
              [class.hover:bg-surface-box]="activeTag() !== null"
              [class.rounded-m3-md]="activeTag() !== null"
            >
              {{ i18n.t().blog.all_tag }} ({{ allPosts().length }})
            </button>
            @for (tag of allTags(); track tag) {
              <button
                type="button"
                (click)="setActiveTag(tag)"
                [attr.aria-pressed]="activeTag() === tag"
                class="m3-tag-pill state-layer focus-ring-m3 min-h-9 px-4 font-mono text-label-md cursor-pointer"
                [class.bg-primary]="activeTag() === tag"
                [class.text-on-primary]="activeTag() === tag"
                [class.rounded-m3-full]="activeTag() === tag"
                [class.font-semibold]="activeTag() === tag"
                [class.bg-surface-low]="activeTag() !== tag"
                [class.text-muted]="activeTag() !== tag"
                [class.hover:text-main]="activeTag() !== tag"
                [class.hover:bg-surface-box]="activeTag() !== tag"
                [class.rounded-m3-md]="activeTag() !== tag"
              >
                {{ tag }}
              </button>
            }
          </div>
        </div>
      </div>

      <!-- Posts Grid -->
      <section class="px-6 py-12 md:py-16">
        <div class="max-w-5xl mx-auto">
          @if (filteredPosts().length === 0) {
            <div class="text-center py-20 rounded-[28px] bg-surface-low">
              <p class="text-body-lg text-muted font-mono">
                {{ i18n.t().blog.no_results }}
              </p>
            </div>
          } @else {
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              @for (post of filteredPosts(); track post.slug) {
                <article
                  class="card-tonal rounded-[28px] p-7 flex flex-col justify-between gap-5 group"
                >
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-4 font-mono text-label-md text-muted">
                      <span>{{ getStatusEmoji(post.status) }} {{ getStatusLabel(post.status) }}</span>
                      <span>{{ post.readTime }} {{ i18n.t().blog.read_time }}</span>
                    </div>

                    <h2 class="text-title-lg-emphasized text-main mb-2 group-hover:text-primary transition-colors">
                      {{ post.title }}
                    </h2>

                    <p class="text-body-md text-muted leading-relaxed line-clamp-3 mb-4">
                      {{ post.excerpt }}
                    </p>

                    <p class="font-mono text-label-md text-muted">
                      {{ post.tags.slice(0, 3).join(' · ') }}
                    </p>
                  </div>

                  <div class="flex items-center justify-between pt-4 border-t border-outline-sub/55 font-mono text-label-md">
                    <span class="text-muted">{{ formatDate(post.date) }}</span>
                    <span class="text-primary font-semibold inline-flex items-center gap-1" aria-hidden="true">
                      {{ i18n.t().blog.read }}
                      <app-icon name="arrowUpRight" [size]="14" />
                    </span>
                  </div>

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
      .m3-tag-pill {
        transition-property: border-radius, background-color, color;
        transition-duration: var(--md-sys-motion-spring-expressive-fast-spatial-duration);
        transition-timing-function: var(--md-sys-motion-spring-expressive-fast-spatial);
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
export class BlogListPageComponent implements OnInit {
  private blogService = inject(BlogService);
  i18n = inject(TranslateService);

  allPosts = signal<BlogPost[]>([]);
  allTags = signal<string[]>([]);
  activeTag = signal<string | null>(null);
  searchQuery = signal<string>('');

  filteredPosts = computed(() => {
    let posts = this.allPosts();
    const tag = this.activeTag();
    const query = this.searchQuery().toLowerCase().trim();

    if (tag) {
      posts = posts.filter((p) => p.tags.some((t) => t.toLowerCase() === tag.toLowerCase()));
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
    this.allTags.set(this.blogService.getAllTags());
  }

  setActiveTag(tag: string | null) {
    this.activeTag.set(tag);
  }

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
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
      month: 'short',
      day: 'numeric',
    });
  }
}
