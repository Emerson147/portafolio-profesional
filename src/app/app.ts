import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TopbarComponent } from './shared/organisms/topbar/topbar.component';
import { FooterComponent } from './shared/organisms/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TopbarComponent, FooterComponent],
  template: `
    <app-topbar />
    <router-outlet />
    <app-footer />
  `,
  styles: [
    `
      :host {
        display: block;
        min-height: 100dvh;
        background-color: var(--md-sys-color-surface);
        color: var(--md-sys-color-on-surface);
      }
    `,
  ],
})
export class App {}
