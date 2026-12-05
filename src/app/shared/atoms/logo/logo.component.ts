import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-logo',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a
      routerLink="/"
      class="inline-flex items-baseline text-[1.125rem] font-bold tracking-[-0.03em] text-main hover:text-primary focus-ring-m3 rounded-m3-sm px-1 py-1 transition-colors duration-200"
    >
      <span>Migatte</span><span class="text-primary">.Dev</span>
    </a>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
    `,
  ],
})
export class LogoComponent {}
