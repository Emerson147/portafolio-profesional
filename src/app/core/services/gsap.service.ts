import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { prefersReducedMotion } from '../utils/dom.util';

@Injectable({ providedIn: 'root' })
export class GsapService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);

  constructor() {
    if (this.isBrowser) {
      gsap.registerPlugin(ScrollToPlugin);
    }
  }

  get gsap(): typeof gsap | null {
    return this.isBrowser ? gsap : null;
  }

  scrollTo(target: string | number, offset = 0) {
    if (!this.isBrowser) return;

    const reducedMotion = prefersReducedMotion();

    if (typeof target === 'string') {
      const element = document.querySelector(target);
      if (!element) return;

      if (reducedMotion) {
        const y = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'auto' });
        return;
      }

      gsap.to(window, {
        duration: 0.75,
        scrollTo: { y: element, offsetY: offset },
        ease: 'power3.inOut',
      });
      return;
    }

    if (reducedMotion) {
      window.scrollTo({ top: target, behavior: 'auto' });
      return;
    }

    gsap.to(window, { duration: 0.75, scrollTo: target, ease: 'power3.inOut' });
  }
}
