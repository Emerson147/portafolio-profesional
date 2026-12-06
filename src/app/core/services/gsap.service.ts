import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { prefersReducedMotion } from '../utils/dom.util';

export interface ScrollToOptions {
  offset?: number;
  onComplete?: () => void;
  onInterrupt?: () => void;
}

@Injectable({ providedIn: 'root' })
export class GsapService {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private savedScrollBehavior: string | null = null;

  constructor() {
    if (this.isBrowser) {
      gsap.registerPlugin(ScrollToPlugin);
    }
  }

  get gsap(): typeof gsap | null {
    return this.isBrowser ? gsap : null;
  }

  scrollTo(target: string | number, offsetOrOptions: number | ScrollToOptions = 0) {
    if (!this.isBrowser) return;

    const opts: ScrollToOptions =
      typeof offsetOrOptions === 'number' ? { offset: offsetOrOptions } : offsetOrOptions;
    const offset = opts.offset ?? 0;
    const reducedMotion = prefersReducedMotion();

    if (typeof target === 'string') {
      const element = document.querySelector(target);
      if (!element) return;

      if (reducedMotion) {
        const y = element.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: y, behavior: 'auto' });
        opts.onComplete?.();
        return;
      }

      this.runWindowTween({ y: element, offsetY: offset }, opts);
      return;
    }

    if (reducedMotion) {
      window.scrollTo({ top: target, behavior: 'auto' });
      opts.onComplete?.();
      return;
    }

    this.runWindowTween(target, opts);
  }

  private runWindowTween(
    scrollToTarget: number | { y: Element; offsetY: number },
    opts: ScrollToOptions,
  ) {
    gsap.killTweensOf(window);
    const restoreScrollBehavior = this.disableNativeSmoothScroll();
    let settled = false;

    const finish = (interrupted: boolean) => {
      if (settled) return;
      settled = true;
      restoreScrollBehavior();
      if (interrupted) {
        opts.onInterrupt?.();
      } else {
        opts.onComplete?.();
      }
    };

    const scrollToVars =
      typeof scrollToTarget === 'number'
        ? { y: scrollToTarget, onAutoKill: () => finish(true) }
        : { ...scrollToTarget, onAutoKill: () => finish(true) };

    gsap.to(window, {
      duration: 0.75,
      scrollTo: scrollToVars,
      ease: 'power3.inOut',
      onComplete: () => finish(false),
      onInterrupt: () => finish(true),
    });
  }

  // Temporarily bypass CSS scroll-behavior: smooth so GSAP frames do not lag and trigger ScrollToPlugin autoKill
  private disableNativeSmoothScroll(): () => void {
    const root = document.documentElement;
    if (this.savedScrollBehavior === null) {
      this.savedScrollBehavior = root.style.scrollBehavior;
    }
    root.style.scrollBehavior = 'auto';

    let restored = false;
    return () => {
      if (restored) return;
      restored = true;
      if (this.savedScrollBehavior !== null) {
        if (this.savedScrollBehavior) {
          root.style.scrollBehavior = this.savedScrollBehavior;
        } else {
          root.style.removeProperty('scroll-behavior');
        }
        this.savedScrollBehavior = null;
      }
    };
  }
}
