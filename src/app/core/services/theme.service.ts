import { Injectable, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { matchesMedia } from '../utils/dom.util';

const THEME_STORAGE_KEY = 'zen-theme';
const PALETTE_STORAGE_KEY = 'zen-palette';

export type ZenPaletteId = 'jade' | 'indigo' | 'amber' | 'plum';

export interface ZenPalette {
  id: ZenPaletteId;
  hue: number;
  chroma: number;
  swatch: string;
}

export const ZEN_PALETTES: readonly ZenPalette[] = [
  { id: 'jade', hue: 158, chroma: 0.12, swatch: 'oklch(62% 0.12 158)' },
  { id: 'indigo', hue: 245, chroma: 0.12, swatch: 'oklch(60% 0.12 245)' },
  { id: 'amber', hue: 58, chroma: 0.115, swatch: 'oklch(68% 0.115 58)' },
  { id: 'plum', hue: 315, chroma: 0.115, swatch: 'oklch(62% 0.115 315)' },
] as const;

const PALETTE_MAP = new Map<ZenPaletteId, ZenPalette>(
  ZEN_PALETTES.map((palette) => [palette.id, palette]),
);

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private platformId = inject(PLATFORM_ID);

  readonly palettes = ZEN_PALETTES;
  isDark = signal<boolean>(false);
  paletteId = signal<ZenPaletteId>('jade');

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const storedTheme = this.readStorage(THEME_STORAGE_KEY);
      const prefersDark = matchesMedia('(prefers-color-scheme: dark)');
      const shouldBeDark = storedTheme ? storedTheme === 'dark' : prefersDark;
      this.applyTheme(shouldBeDark, false);

      const storedPalette = this.readStorage(PALETTE_STORAGE_KEY);
      const validPalette =
        storedPalette && PALETTE_MAP.has(storedPalette as ZenPaletteId)
          ? (storedPalette as ZenPaletteId)
          : 'jade';
      this.applyPalette(validPalette, false);
    }
  }

  toggle(event?: MouseEvent) {
    const nextDark = !this.isDark();
    this.runThemeTransition(() => this.applyTheme(nextDark), event);
  }

  /** Switches the OKLCH seed hue across Light and Dark surfaces with an optional circle reveal. */
  setPalette(id: ZenPaletteId, event?: MouseEvent) {
    if (!PALETTE_MAP.has(id) || this.paletteId() === id) return;
    this.runThemeTransition(() => this.applyPalette(id), event);
  }

  private runThemeTransition(apply: () => void, event?: MouseEvent) {
    if (!isPlatformBrowser(this.platformId)) {
      apply();
      return;
    }

    const doc = document as Document & {
      startViewTransition?: (updateCallback: () => void) => { finished: Promise<void> };
    };

    if (!doc.startViewTransition) {
      apply();
      return;
    }

    const { x, y } = this.resolveOrigin(event);
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const html = document.documentElement;
    html.style.setProperty('--vt-x', `${x}px`);
    html.style.setProperty('--vt-y', `${y}px`);
    html.style.setProperty('--vt-r', `${radius}px`);
    html.classList.add('theme-vt');

    const transition = doc.startViewTransition(() => {
      apply();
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
      document.documentElement.classList.toggle('dark', dark);
      if (persist) {
        this.writeStorage(THEME_STORAGE_KEY, dark ? 'dark' : 'light');
      }
    }
  }

  private applyPalette(id: ZenPaletteId, persist = true) {
    const palette = PALETTE_MAP.get(id) ?? ZEN_PALETTES[0];
    this.paletteId.set(palette.id);

    if (isPlatformBrowser(this.platformId)) {
      const html = document.documentElement;
      html.style.setProperty('--seed-hue', String(palette.hue));
      html.style.setProperty('--seed-chroma', String(palette.chroma));
      html.dataset['zenPalette'] = palette.id;
      if (persist) {
        this.writeStorage(PALETTE_STORAGE_KEY, palette.id);
      }
    }
  }

  private readStorage(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private writeStorage(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota/security errors in restricted browsing contexts
    }
  }
}
