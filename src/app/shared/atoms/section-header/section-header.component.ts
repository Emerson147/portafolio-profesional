import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <header class="mb-10 md:mb-12">
      @if (index() || kicker()) {
        <div
          class="section-eyebrow inline-flex items-center gap-2 px-3 py-1 mb-3.5 rounded-m3-full bg-primary-box/70 text-on-primary-box"
        >
          <span class="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true"></span>
          @if (index()) {
            <span class="font-mono text-[11px] font-bold tracking-[0.14em] tabular-nums">
              {{ index() }}
            </span>
          }
          @if (index() && kicker()) {
            <span class="opacity-40 font-mono text-[11px]" aria-hidden="true">/</span>
          }
          @if (kicker()) {
            <span class="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]">
              {{ kicker() }}
            </span>
          }
        </div>
      }

      <div class="flex items-center gap-5 sm:gap-6">
        <h2
          class="text-[clamp(1.75rem,3.1vw,2.35rem)] font-extrabold text-main tracking-[-0.03em] leading-[1.1] text-balance"
        >
          {{ title() }}
        </h2>
        <span
          class="section-header-rule hidden sm:block h-[1.5px] flex-1 min-w-12 rounded-full"
          aria-hidden="true"
        ></span>
      </div>

      @if (subtitle()) {
        <p class="text-body-lg text-muted mt-3.5 max-w-[60ch] leading-relaxed text-pretty">
          {{ subtitle() }}
        </p>
      }
    </header>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .section-eyebrow {
        border: 1px solid color-mix(in oklab, var(--md-sys-color-primary) 16%, transparent);
      }

      .section-header-rule {
        background: linear-gradient(
          to right,
          color-mix(in oklab, var(--md-sys-color-primary) 55%, transparent) 0%,
          color-mix(in oklab, var(--md-sys-color-outline-variant) 70%, transparent) 36%,
          transparent 100%
        );
      }

      @media (forced-colors: active) {
        .section-eyebrow {
          border: 1px solid CanvasText;
        }

        .section-header-rule {
          background: GrayText;
        }
      }
    `,
  ],
})
export class SectionHeaderComponent {
  index = input<string>('');
  kicker = input<string>('');
  title = input.required<string>();
  subtitle = input<string>('');
}
