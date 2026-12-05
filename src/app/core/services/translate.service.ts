import { Injectable, inject, PLATFORM_ID, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { es, Translations } from '../i18n/es';
import { en } from '../i18n/en';

export type Lang = 'es' | 'en';

const LANG_STORAGE_KEY = 'zen-lang';

@Injectable({
  providedIn: 'root',
})
export class TranslateService {
  private platformId = inject(PLATFORM_ID);

  lang = signal<Lang>('es');

  // The full translations object for the current language
  t = computed<Translations>(() => (this.lang() === 'es' ? es : en));

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem(LANG_STORAGE_KEY);
      } catch {
        stored = null;
      }

      const initialLang: Lang =
        stored === 'es' || stored === 'en'
          ? stored
          : navigator.language.startsWith('es')
            ? 'es'
            : 'en';

      this.lang.set(initialLang);
      document.documentElement.lang = initialLang;
    }
  }

  toggle() {
    this.setLang(this.lang() === 'es' ? 'en' : 'es');
  }

  setLang(lang: Lang) {
    this.lang.set(lang);
    if (isPlatformBrowser(this.platformId)) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch {
        // Ignore storage errors in restricted contexts
      }
      document.documentElement.lang = lang;
    }
  }
}
