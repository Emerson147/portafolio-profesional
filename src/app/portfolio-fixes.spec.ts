import { TestBed } from '@angular/core/testing';
import {
  BrowserDynamicTestingModule,
  platformBrowserDynamicTesting,
} from '@angular/platform-browser-dynamic/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { describe, beforeEach, afterEach, it, expect, vi } from 'vitest';

import { BLOG_POSTS } from './core/data/blog.data';
import { PROJECTS } from './core/data/projects.data';
import { BlogService } from './core/services/blog.service';
import { ContactService } from './core/services/contact.service';
import { GsapService } from './core/services/gsap.service';
import { ThemeService } from './core/services/theme.service';
import { TranslateService } from './core/services/translate.service';
import { BlogDetailPageComponent } from './pages/blog/blog-detail-page.component';
import { BlogListPageComponent } from './pages/blog/blog-list-page.component';
import { HomePageComponent } from './pages/home/home-page.component';
import { ContactSectionComponent } from './shared/organisms/contact-section/contact-section.component';
import { ProjectsSectionComponent } from './shared/organisms/projects-section/projects-section.component';
import { TopbarComponent } from './shared/organisms/topbar/topbar.component';

try {
  TestBed.initTestEnvironment(
    BrowserDynamicTestingModule,
    platformBrowserDynamicTesting(),
  );
} catch {
  // Already initialized
}

function ensureDomStubs() {
  const store = new Map<string, string>();
  const storageStub: Storage = {
    get length() {
      return store.size;
    },
    clear: () => store.clear(),
    getItem: (key: string) => store.get(key) ?? null,
    key: (index: number) => Array.from(store.keys())[index] ?? null,
    removeItem: (key: string) => {
      store.delete(key);
    },
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
  };
  Object.defineProperty(globalThis, 'localStorage', { value: storageStub, configurable: true });
  Object.defineProperty(window, 'localStorage', { value: storageStub, configurable: true });
  window.scrollTo = vi.fn();

  if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  }

  if (!('IntersectionObserver' in window)) {
    class MockIntersectionObserver {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }
    Object.defineProperty(window, 'IntersectionObserver', {
      writable: true,
      value: MockIntersectionObserver,
    });
  }

  if (typeof HTMLDialogElement !== 'undefined') {
    if (!HTMLDialogElement.prototype.showModal) {
      HTMLDialogElement.prototype.showModal = function () {
        this.setAttribute('open', '');
      };
    }
    if (!HTMLDialogElement.prototype.close) {
      HTMLDialogElement.prototype.close = function () {
        this.removeAttribute('open');
      };
    }
  }
}

describe('Portfolio Step 2 bug fixes', () => {
  beforeEach(() => {
    ensureDomStubs();
    localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
    TestBed.resetTestingModule();
  });

  it('BlogService.getAll() should not mutate BLOG_POSTS order', () => {
    const originalSlugs = BLOG_POSTS.map((p) => p.slug);
    const service = new BlogService();
    const sorted = service.getAll();

    expect(sorted).not.toBe(BLOG_POSTS);
    expect(BLOG_POSTS.map((p) => p.slug)).toEqual(originalSlugs);
  });

  it('TranslateService should initialize documentElement.lang in constructor', async () => {
    localStorage.setItem('zen-lang', 'en');
    await TestBed.configureTestingModule({}).compileComponents();
    const translate = TestBed.inject(TranslateService);

    expect(translate.lang()).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('ThemeService should restore persisted Zen palette hue on initialization', async () => {
    localStorage.setItem('zen-theme', 'dark');
    localStorage.setItem('zen-palette', 'plum');
    await TestBed.configureTestingModule({}).compileComponents();
    const theme = TestBed.inject(ThemeService);

    expect(theme.isDark()).toBe(true);
    expect(theme.paletteId()).toBe('plum');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.documentElement.style.getPropertyValue('--seed-hue')).toBe('315');
    expect(document.documentElement.dataset['zenPalette']).toBe('plum');
  });

  it('BlogDetailPageComponent should clear post and show 404 when navigating to unknown slug', async () => {
    localStorage.setItem('zen-lang', 'es');
    const paramMap$ = new BehaviorSubject(
      convertToParamMap({ slug: 'angular-signals-reactive-state' }),
    );

    await TestBed.configureTestingModule({
      imports: [BlogDetailPageComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: paramMap$.asObservable() } },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(BlogDetailPageComponent);
    fixture.detectChanges();

    expect(fixture.componentInstance.post()?.slug).toBe('angular-signals-reactive-state');
    expect(fixture.componentInstance.notFound()).toBe(false);
    expect(fixture.componentInstance.tocItems().length).toBeGreaterThan(0);

    paramMap$.next(convertToParamMap({ slug: 'non-existent-slug' }));
    fixture.detectChanges();

    expect(fixture.componentInstance.post()).toBeNull();
    expect(fixture.componentInstance.notFound()).toBe(true);
    expect(fixture.componentInstance.tocItems().length).toBe(0);
    expect(fixture.nativeElement.textContent).toContain('no encontrado');
  });

  it('BlogListPageComponent should expose 4 curated topic filters and filter articles cleanly', async () => {
    localStorage.setItem('zen-lang', 'es');
    await TestBed.configureTestingModule({
      imports: [BlogListPageComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(BlogListPageComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    const topicBtns = el.querySelectorAll('.m3-btn-group-item');
    expect(topicBtns.length).toBe(4);
    expect(el.querySelectorAll('.blog-card').length).toBe(BLOG_POSTS.length);

    expect(document.title).toBe('Jardín Digital — MigatteDev');
    TestBed.inject(TranslateService).toggle();
    fixture.detectChanges();
    expect(document.title).toBe('Digital Garden — MigatteDev');
    TestBed.inject(TranslateService).toggle();
    fixture.detectChanges();

    fixture.componentInstance.setActiveTopic('Angular');
    fixture.detectChanges();
    expect(fixture.componentInstance.filteredPosts().length).toBe(2);
    expect(el.textContent).toContain('Angular Signals');
  });

  it('ContactSectionComponent should enter error state and render alert when sendMessage emits false', async () => {
    await TestBed.configureTestingModule({
      imports: [ContactSectionComponent],
      providers: [
        {
          provide: ContactService,
          useValue: { sendMessage: () => of(false) },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.detectChanges();

    const contactEl = fixture.nativeElement as HTMLElement;
    expect(contactEl.querySelectorAll('#contact-form > div > div.grid > div.min-w-0').length).toBe(2);

    const comp = fixture.componentInstance;

    // Validation stays deferred when untouched, then flags after invalid submit
    comp.contactForm.get('name')?.markAsTouched();
    fixture.detectChanges();
    expect(comp.isFieldInvalid('name')).toBe(false);

    comp.onSubmit();
    fixture.detectChanges();
    expect(comp.isFieldInvalid('name')).toBe(true);
    const nameInput = (fixture.nativeElement as HTMLElement).querySelector('input#name');
    expect(nameInput?.getAttribute('aria-invalid')).toBe('true');

    await comp.copyEmail();
    fixture.detectChanges();
    expect(comp.emailCopied()).toBe(true);

    comp.contactForm.setValue({
      name: 'Emerson',
      email: 'emerson@example.com',
      subject: 'Test',
      message: 'Mensaje de prueba suficientemente largo',
    });

    comp.onSubmit();
    fixture.detectChanges();

    expect(comp.submitStatus()).toBe('error');
    const alert = (fixture.nativeElement as HTMLElement).querySelector('[role="alert"]');
    expect(alert).toBeTruthy();
  });

  it('ProjectsSectionComponent should use curated core stack filters, support modal navigation, and avoid close/open race', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });

    await TestBed.configureTestingModule({
      imports: [ProjectsSectionComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProjectsSectionComponent);
    fixture.detectChanges();

    const filterBtns = (fixture.nativeElement as HTMLElement).querySelectorAll('.m3-btn-group-item');
    expect(filterBtns.length).toBe(4);

    const comp = fixture.componentInstance;
    comp.filterBy('Spring Boot');
    fixture.detectChanges();
    expect(comp.filteredProjects().length).toBe(3);

    comp.filterBy('all');
    fixture.detectChanges();

    const cards = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.project-card'),
    );
    expect(cards.length).toBe(PROJECTS.length);
    expect(cards.every((c) => c.classList.contains('visible'))).toBe(true);

    // Race check + Prev/Next navigation
    comp.openModal(PROJECTS[0]);
    vi.advanceTimersByTime(50);
    comp.navigateModal(1);
    expect(comp.selectedProject()?.slug).toBe(PROJECTS[1].slug);

    comp.closeModal();
    vi.advanceTimersByTime(50);
    comp.openModal(PROJECTS[2]);
    vi.advanceTimersByTime(600);

    expect(comp.selectedProject()?.slug).toBe(PROJECTS[2].slug);
    expect(comp.modalVisible()).toBe(true);
  });

  it('HomePageComponent and TopbarComponent should render Hero, CodeSnippet, Process, and Projects', async () => {
    localStorage.setItem('zen-lang', 'es');
    await TestBed.configureTestingModule({
      imports: [HomePageComponent, TopbarComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const topbarFixture = TestBed.createComponent(TopbarComponent);
    topbarFixture.detectChanges();
    expect(topbarFixture.nativeElement.textContent).toContain('Migatte.Dev');
    expect(topbarFixture.nativeElement.textContent).toContain('Metodología');

    // Floating capsule scroll transform, scroll-spy active pill, and Zen palette switcher
    const topbarComp = topbarFixture.componentInstance;
    const topbarEl = topbarFixture.nativeElement as HTMLElement;
    topbarComp.isScrolled.set(true);
    topbarComp.activeFragment.set('projects');
    topbarFixture.detectChanges();

    expect(topbarEl.querySelector('.topbar-capsule--floating')).toBeTruthy();
    expect(topbarEl.querySelector('a[aria-current="location"]')?.textContent).toContain('Proyectos');

    // Anchor clicks use pure GSAP smooth scroll without triggering competing RouterLink anchor jumps
    const gsap = TestBed.inject(GsapService);
    const scrollSpy = vi.spyOn(gsap, 'scrollTo');
    const contactLink = topbarEl.querySelector<HTMLAnchorElement>('a[href="/#contact-form"]');
    expect(contactLink).toBeTruthy();
    contactLink?.click();
    topbarFixture.detectChanges();
    expect(topbarComp.activeFragment()).toBe('contact-form');
    expect(scrollSpy).toHaveBeenCalledWith(
      '#contact-form',
      expect.objectContaining({ offset: 88 }),
    );
    scrollSpy.mockRestore();

    const paletteButtons = topbarEl.querySelectorAll('#zen-palette-popover button');
    expect(paletteButtons.length).toBe(4);
    (paletteButtons[1] as HTMLButtonElement).click();
    topbarFixture.detectChanges();

    const theme = TestBed.inject(ThemeService);
    expect(theme.paletteId()).toBe('indigo');
    expect(document.documentElement.style.getPropertyValue('--seed-hue')).toBe('245');
    expect(localStorage.getItem('zen-palette')).toBe('indigo');

    const homeFixture = TestBed.createComponent(HomePageComponent);
    homeFixture.detectChanges();
    const el = homeFixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-code-snippet')).toBeTruthy();
    expect(el.querySelector('.code-editor-track.flex-nowrap')).toBeTruthy();
    expect(document.title).toBe('Emerson Quijada | MigatteDev - Full Stack Developer');
    expect(el.querySelector('picture source[srcset="images/emerson_1.webp"]')).toBeTruthy();
    expect(el.querySelectorAll('app-section-header .section-eyebrow').length).toBe(6);
    expect(el.querySelectorAll('app-section-header .section-header-rule').length).toBe(6);
    expect(el.querySelector('app-process-section')).toBeTruthy();
    expect(el.querySelector('app-stack-section')).toBeTruthy();
    expect(el.textContent).toContain('Dominio y necesidad');
    expect(el.textContent).toContain('Importaciones DENRAF');
    expect(el.textContent).toContain('Suites Vitest');
    expect(el.textContent).toContain('Backend & Persistencia');
    expect(el.textContent).not.toContain('2 años');

    const testingTab = el.querySelector<HTMLButtonElement>('#stack-tab-testing');
    expect(testingTab).toBeTruthy();
    testingTab?.click();
    homeFixture.detectChanges();
    expect(el.textContent).toContain('Vitest (47 suites)');

    expect(el.querySelector('app-services-section')).toBeTruthy();
    expect(el.textContent).toContain('Plataformas ERP / POS a medida');
    const solutionBtn = el.querySelector<HTMLButtonElement>('app-services-section article button');
    expect(solutionBtn).toBeTruthy();
    solutionBtn?.click();
    homeFixture.detectChanges();
    const subjectInput = el.querySelector<HTMLInputElement>('#contact-form input#subject');
    expect(subjectInput?.value).toBe('Consulta: Plataforma ERP / POS a medida');
  });

  it('TopbarComponent should glide active pill horizontally between desktop nav items', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'requestAnimationFrame', 'cancelAnimationFrame'] });
    const origInnerWidth = window.innerWidth;
    Object.defineProperty(window, 'innerWidth', { value: 1280, configurable: true });

    try {
      await TestBed.configureTestingModule({
        imports: [TopbarComponent],
        providers: [provideRouter([])],
      }).compileComponents();

      const fixture = TestBed.createComponent(TopbarComponent);
      fixture.detectChanges();
      const comp = fixture.componentInstance;
      const el = fixture.nativeElement as HTMLElement;
      const navList = el.querySelector<HTMLUListElement>('ul#primary-nav-list');
      const projectsLink = el.querySelector<HTMLAnchorElement>('a[href="/#projects"]');
      const contactLink = el.querySelector<HTMLAnchorElement>('a[href="/#contact-form"]');

      expect(navList && projectsLink && contactLink).toBeTruthy();

      navList!.getBoundingClientRect = () => ({ left: 200, width: 420 } as DOMRect);
      projectsLink!.getBoundingClientRect = () => ({ left: 360, width: 96 } as DOMRect);
      contactLink!.getBoundingClientRect = () => ({ left: 460, width: 92 } as DOMRect);

      comp.activeFragment.set('projects');
      fixture.detectChanges();
      vi.advanceTimersByTime(50);
      fixture.detectChanges();

      expect(comp.navPillReady()).toBe(true);
      expect(comp.navPillAnimate()).toBe(true);
      expect(comp.navPillX()).toBe('160px');
      expect(comp.navPillW()).toBe('96px');
      expect(navList!.style.getPropertyValue('--nav-pill-x')).toBe('160px');

      const gsap = TestBed.inject(GsapService);
      vi.spyOn(gsap, 'scrollTo').mockImplementation(() => {});
      contactLink!.click();
      fixture.detectChanges();
      vi.advanceTimersByTime(30);
      fixture.detectChanges();

      expect(comp.navPillX()).toBe('260px');
      expect(comp.navPillW()).toBe('92px');
      expect(navList!.classList.contains('nav-pill-animate')).toBe(true);

      // Palette badge sits outside the overflow-clipped .state-layer button
      const paletteTrigger = el.querySelector<HTMLButtonElement>('#zen-palette-trigger');
      const paletteDot = el.querySelector<HTMLElement>('.zen-palette-dot');
      expect(paletteTrigger && paletteDot).toBeTruthy();
      expect(paletteTrigger!.contains(paletteDot!)).toBe(false);

      // Mobile menu toggles open with container sheet and animates closed on outside tap
      comp.toggleMobile();
      fixture.detectChanges();
      expect(comp.mobileOpen()).toBe(true);
      expect(navList!.classList.contains('mobile-sheet-open')).toBe(true);
      document.dispatchEvent(new Event('pointerdown', { bubbles: true }));
      fixture.detectChanges();
      expect(comp.mobileOpen()).toBe(false);
      expect(comp.mobileClosing()).toBe(true);
      vi.advanceTimersByTime(200);
      fixture.detectChanges();
      expect(comp.mobileClosing()).toBe(false);
    } finally {
      Object.defineProperty(window, 'innerWidth', { value: origInnerWidth, configurable: true });
    }
  });
});
