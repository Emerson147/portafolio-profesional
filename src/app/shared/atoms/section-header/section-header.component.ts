import { Component, input } from '@angular/core';

@Component({
  selector: 'app-section-header',
  standalone: true,
  template: `
    <header class="mb-10 md:mb-12">
      <div class="flex items-center gap-6">
        <h2
          class="text-headline-lg-emphasized md:text-display-sm-emphasized text-main tracking-tight"
        >
          {{ title() }}
        </h2>
        <span
          class="hidden sm:block h-px flex-1 min-w-8 bg-outline-sub/70"
          aria-hidden="true"
        ></span>
      </div>
      @if (subtitle()) {
        <p class="text-body-lg text-muted mt-3 max-w-[60ch] leading-relaxed">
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
    `,
  ],
})
export class SectionHeaderComponent {
  title = input.required<string>();
  subtitle = input<string>('');
}
