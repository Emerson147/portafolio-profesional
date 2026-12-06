import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-surface text-main font-sans relative overflow-x-clip">
      <!-- Subtle Zen ambient mineral wash (no grid lines) -->
      <div class="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div
          class="absolute -top-40 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[460px] rounded-full opacity-75 blur-[140px]"
          style="background: radial-gradient(ellipse at center, var(--md-sys-hero-glow) 0%, transparent 72%);"
        ></div>
      </div>

      <div class="relative z-10">
        <ng-content />
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class MainLayoutComponent {}
