import { Injectable, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { matchesMedia } from '../utils/dom.util';

const THEME_STORAGE_KEY = 'zen-theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);

  isDark = signal<boolean>(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(THEME_STORAGE_KEY);
      } catch {
        stored = null;
      }
      const prefersDark = matchesMedia('(prefers-color-scheme: dark)');
      const shouldBeDark = stored ? stored === 'dark' : prefersDark;
      this.applyTheme(shouldBeDark, false);
    }
  }

  toggle(event?: MouseEvent) {
    const nextDark = !this.isDark();

    if (!isPlatformBrowser(this.platformId)) {
      this.isDark.set(nextDark);
      return;
    }

    const doc = document as Document & {
      startViewTransition?: (updateCallback: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition) {
      this.applyTheme(nextDark);
      return;
    }

    const { x, y } = this.resolveOrigin(event);
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const html = document.documentElement;
    html.style.setProperty('--vt-x', `${x}px`);
    html.style.setProperty('--vt-y', `${y}px`);
    html.style.setProperty('--vt-r', `${radius}px`);
    html.classList.add('theme-vt');

    const transition = doc.startViewTransition(() => {
      this.applyTheme(nextDark);
    });

    transition.finished.finally(() => {
      html.classList.remove('theme-vt');
      html.style.removeProperty('--vt-x');
      html.style.removeProperty('--vt-y');
      html.style.removeProperty('--vt-r');
    });
  }

  private resolveOrigin(event?: MouseEvent): { x: number; y: number } {
    if (event && (event.clientX !== 0 || event.clientY !== 0)) {
      return { x: event.clientX, y: event.clientY };
    }

    if (event?.currentTarget instanceof HTMLElement) {
      const rect = event.currentTarget.getBoundingClientRect();
      return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    }

    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }

  private applyTheme(dark: boolean, persist = true) {
    this.isDark.set(dark);
    if (isPlatformBrowser(this.platformId)) {
      const html = document.documentElement;
      html.classList.toggle('dark', dark);
      if (persist) {
        try {
          localStorage.setItem(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
        } catch {
          // Ignore storage quota/security errors in restricted browsing contexts
        }
      }
    }
  }
}
