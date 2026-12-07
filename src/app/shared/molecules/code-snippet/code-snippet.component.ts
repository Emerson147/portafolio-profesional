import {
  Component,
  signal,
  inject,
  PLATFORM_ID,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { prefersReducedMotion } from '../../../core/utils/dom.util';

type TType =
  | 'annotation'
  | 'keyword'
  | 'type'
  | 'method'
  | 'string'
  | 'comment'
  | 'bracket'
  | 'variable'
  | 'number'
  | 'operator'
  | 'plain';

interface Token {
  text: string;
  t: TType;
}
interface CodeLine {
  tokens: Token[];
  indent: number;
  speed?: number;
}

interface Tab {
  filename: string;
  lang: string;
  lines: CodeLine[];
}

const k = (text: string): Token => ({ text, t: 'keyword' });
const a = (text: string): Token => ({ text, t: 'annotation' });
const ty = (text: string): Token => ({ text, t: 'type' });
const m = (text: string): Token => ({ text, t: 'method' });
const s = (text: string): Token => ({ text, t: 'string' });
const c = (text: string): Token => ({ text, t: 'comment' });
const br = (text: string): Token => ({ text, t: 'bracket' });
const v = (text: string): Token => ({ text, t: 'variable' });
const op = (text: string): Token => ({ text, t: 'operator' });

const JAVA_LINES: CodeLine[] = [
  { indent: 0, speed: 90, tokens: [a('@RestController')] },
  {
    indent: 0,
    speed: 90,
    tokens: [a('@RequestMapping'), br('('), s('"/api/v1/inventory"'), br(')')],
  },
  { indent: 0, speed: 90, tokens: [k('public class '), ty('AbcRotationController '), br('{')] },
  {
    indent: 1,
    speed: 80,
    tokens: [k('private final '), ty('EvaluateRotationUseCase '), v('useCase'), op(';')],
  },
  { indent: 0, speed: 30, tokens: [] },
  { indent: 1, speed: 70, tokens: [a('@GetMapping'), br('('), s('"/abc"'), br(')')] },
  {
    indent: 1,
    speed: 100,
    tokens: [
      k('public '),
      ty('List'),
      br('<'),
      ty('RotationReport'),
      br('> '),
      m('analyze'),
      br('() {'),
    ],
  },
  {
    indent: 2,
    speed: 100,
    tokens: [k('return '), v('useCase'), op('.'), m('execute'), br('();')],
  },
  { indent: 1, speed: 40, tokens: [br('}')] },
  { indent: 0, speed: 30, tokens: [] },
  { indent: 1, speed: 60, tokens: [c('// Hexagonal port · @Transactional')] },
  { indent: 1, speed: 70, tokens: [a('@PostMapping'), br('('), s('"/settle"'), br(')')] },
  {
    indent: 1,
    speed: 100,
    tokens: [
      k('public void '),
      m('settleFair'),
      br('('),
      a('@RequestBody '),
      ty('SettleCmd '),
      v('cmd'),
      br(') {'),
    ],
  },
  {
    indent: 2,
    speed: 100,
    tokens: [v('useCase'), op('.'), m('settle'), br('('), v('cmd'), br(');')],
  },
  { indent: 1, speed: 40, tokens: [br('}')] },
  { indent: 0, speed: 40, tokens: [br('}')] },
];

const TS_LINES: CodeLine[] = [
  { indent: 0, speed: 90, tokens: [a('@Component'), br('({')] },
  { indent: 1, speed: 120, tokens: [v('selector'), op(': '), s("'app-stock-alerts'"), op(',')] },
  { indent: 1, speed: 100, tokens: [v('standalone'), op(': '), k('true'), op(',')] },
  { indent: 0, speed: 60, tokens: [br('})')] },
  { indent: 0, speed: 40, tokens: [] },
  { indent: 0, speed: 120, tokens: [k('export class '), ty('StockAlertStore '), br('{')] },
  {
    indent: 1,
    speed: 140,
    tokens: [v('items '), op('= '), m('signal'), br('<'), ty('StockItem'), br('[]>('), br('[]);')],
  },
  { indent: 0, speed: 40, tokens: [] },
  {
    indent: 1,
    speed: 140,
    tokens: [
      v('critical '),
      op('= '),
      m('computed'),
      br('(() => '),
      k('this'),
      op('.'),
      v('items'),
      br('().'),
      m('filter'),
      br('('),
      v('i'),
      op(' => '),
      v('i'),
      op('.'),
      v('qty'),
      op(' <= '),
      v('i'),
      op('.'),
      v('min'),
      br('));'),
    ],
  },
  { indent: 0, speed: 40, tokens: [] },
  { indent: 1, speed: 100, tokens: [c('// M3 Expressive state sync')] },
  { indent: 1, speed: 120, tokens: [m('refresh'), br('(): '), k('void '), br('{')] },
  {
    indent: 2,
    speed: 140,
    tokens: [
      k('this'),
      op('.'),
      v('api'),
      op('.'),
      m('fetchInventory'),
      br('().'),
      m('subscribe'),
      br('('),
      v('data'),
      op(' => '),
      k('this'),
      op('.'),
      v('items'),
      op('.'),
      m('set'),
      br('('),
      v('data'),
      br('));'),
    ],
  },
  { indent: 1, speed: 60, tokens: [br('}')] },
  { indent: 0, speed: 60, tokens: [br('}')] },
];

const TABS: Tab[] = [
  { filename: 'AbcRotationController.java', lang: 'Java 21', lines: JAVA_LINES },
  { filename: 'stock-alert.store.ts', lang: 'Angular 21', lines: TS_LINES },
];

@Component({
  selector: 'app-code-snippet',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      data-theme="dark"
      class="code-editor relative shadow-m3-level2 overflow-hidden flex flex-col"
    >
      <!-- Single-row M3 Expressive Connected Tab Header -->
      <div class="code-editor-bar flex items-center justify-between gap-3 px-3 sm:px-4 py-3">
        <div
          class="code-editor-track flex flex-nowrap items-center gap-1 p-1 rounded-m3-full max-w-full overflow-x-auto"
          role="tablist"
          aria-label="Code samples"
        >
          @for (tab of TABS; track tab.filename; let i = $index) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeTab() === i"
              (click)="selectTab(i)"
              class="code-editor-tab focus-ring-m3 shrink-0 px-2.5 sm:px-3 py-1.5 text-[11.5px] sm:text-[12.5px] font-mono whitespace-nowrap cursor-pointer"
              [class.code-editor-tab--active]="activeTab() === i"
            >
              <span
                class="inline-block w-1.5 h-1.5 rounded-full mr-1.5 align-middle"
                [style.background]="tabColor(tab.lang)"
                aria-hidden="true"
              ></span>
              {{ tab.filename }}
            </button>
          }
        </div>

        <span class="hidden sm:inline font-mono text-[12.5px] code-editor-status shrink-0 pr-1">
          {{ activeLang() }}
        </span>
      </div>

      <!-- Editor body -->
      <div class="flex-1 flex" [style.min-height]="editorMinHeight">
        <div
          #codeArea
          aria-live="off"
          class="flex-1 px-4 py-4 sm:px-5 sm:py-5 font-mono text-[13px] leading-6 overflow-x-auto"
        >
          @for (line of visibleLines(); track $index; let i = $index) {
            <div
              class="code-line flex items-start gap-3 rounded-m3-xs px-1 transition-colors duration-150"
              [class.code-line--active]="i === visibleLines().length - 1 && isTyping()"
            >
              <span
                class="code-editor-ln select-none text-right shrink-0 w-5 tabular-nums text-[12.5px] pt-px"
                aria-hidden="true"
              >
                {{ i + 1 }}
              </span>

              <span
                class="flex-1 block min-h-[1.5rem] whitespace-pre"
                [style.padding-left.ch]="line.indent * 2"
              >
                @for (tok of line.tokens; track $index) {
                  <span [class]="tokenClass(tok.t)">{{ tok.text }}</span>
                }
                @if (i === visibleLines().length - 1 && isTyping()) {
                  <span class="cursor-ibeam code-editor-cursor ml-0.5" aria-hidden="true">▌</span>
                }
              </span>
            </div>
          }
        </div>
      </div>

      <!-- Minimal status bar -->
      <div
        class="code-editor-bar code-editor-status flex items-center justify-between px-5 py-2.5 font-mono text-[12.5px]"
      >
        <div class="flex items-center gap-2">
          <span
            class="inline-block w-2 h-2 rounded-full code-dot-ok"
            aria-hidden="true"
          ></span>
          <span [style.color]="statusColor()">{{ statusText() }}</span>
        </div>
        <div class="flex items-center gap-3 tabular-nums">
          <span class="sm:hidden">{{ activeLang() }}</span>
          <span>Ln {{ visibleLines().length }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      /* Calm slate charcoal tonal surface with M3 Expressive 28px corner scale */
      .code-editor {
        min-width: 0;
        max-width: 100%;
        border-radius: var(--md-sys-shape-corner-extra-large);
        background-color: var(--md-sys-color-surface-container-high);
        color: var(--md-sys-color-on-surface);
        border: 1px solid color-mix(in oklab, var(--md-sys-color-outline-variant) 40%, transparent);
      }

      .code-editor-bar {
        background-color: var(--md-sys-color-surface-container);
      }

      .code-editor-track {
        background-color: var(--md-sys-color-surface-container-highest);
        scrollbar-width: none;
      }

      .code-editor-track::-webkit-scrollbar {
        display: none;
      }

      .code-editor-tab {
        border-radius: var(--md-sys-shape-corner-small);
        color: var(--md-sys-color-on-surface-variant);
        transition-property: border-radius, background-color, color;
        transition-duration: var(--md-sys-motion-spring-expressive-fast-spatial-duration);
        transition-timing-function: var(--md-sys-motion-spring-expressive-fast-spatial);
      }

      .code-editor-tab:hover {
        color: var(--md-sys-color-on-surface);
      }

      .code-editor-tab--active {
        border-radius: var(--md-sys-shape-corner-full);
        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);
      }

      .code-line--active {
        background-color: color-mix(in oklab, var(--md-sys-color-primary) 12%, transparent);
      }

      .code-editor-ln {
        color: var(--md-sys-color-on-surface-variant);
      }

      .code-editor-cursor {
        color: var(--md-sys-color-primary);
      }

      .code-editor-status {
        color: var(--md-sys-color-on-surface-variant);
      }

      .code-dot-ok {
        background-color: var(--md-sys-color-primary);
      }

      .cursor-ibeam {
        animation: blink 0.85s step-end infinite;
      }
      @keyframes blink {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .cursor-ibeam {
          animation: none;
        }
      }

      .t-annotation {
        color: #f4b77f;
      }
      .t-keyword {
        color: #f38b82;
      }
      .t-type {
        color: #8cc8ff;
      }
      .t-method {
        color: #cfaeff;
      }
      .t-string {
        color: #9ed2b7;
      }
      .t-comment {
        color: #9aa69f;
        font-style: italic;
      }
      .t-bracket {
        color: #aeb8b2;
      }
      .t-variable {
        color: #f4b77f;
      }
      .t-number {
        color: #8cc8ff;
      }
      .t-operator {
        color: #f38b82;
      }
      .t-plain {
        color: #e4eae6;
      }
    `,
  ],
})
export class CodeSnippetComponent implements OnInit, OnDestroy {
  @ViewChild('codeArea') codeAreaRef!: ElementRef<HTMLDivElement>;

  TABS = TABS;
  readonly editorMinHeight = `calc(${Math.max(...TABS.map((t) => t.lines.length))} * 1.5rem + 2.5rem)`;

  visibleLines = signal<CodeLine[]>([]);
  isTyping = signal(true);
  activeTab = signal(0);
  statusText = signal('Initializing...');
  statusColor = signal('var(--md-sys-color-on-surface-variant)');
  activeLang = signal(TABS[0].lang);

  private platformId = inject(PLATFORM_ID);
  private timeouts: ReturnType<typeof setTimeout>[] = [];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId) && prefersReducedMotion()) {
      this.showStaticTab(0);
      return;
    }
    this.startTab(0);
  }

  ngOnDestroy() {
    this.clearTimers();
  }

  selectTab(tabIdx: number) {
    this.clearTimers();
    if (isPlatformBrowser(this.platformId) && prefersReducedMotion()) {
      this.showStaticTab(tabIdx);
      return;
    }
    this.startTab(tabIdx);
  }

  tokenClass(t: TType): string {
    return `t-${t}`;
  }

  tabColor(lang: string): string {
    return lang.startsWith('Java') ? '#f4b77f' : '#8cc8ff';
  }

  private clearTimers() {
    this.timeouts.forEach((t) => clearTimeout(t));
    this.timeouts = [];
  }

  private showStaticTab(tabIdx: number) {
    this.activeTab.set(tabIdx);
    this.activeLang.set(TABS[tabIdx].lang);
    this.visibleLines.set(TABS[tabIdx].lines);
    this.isTyping.set(false);
    this.statusText.set(tabIdx === 0 ? 'Build successful ✓' : 'Signals active ✓');
    this.statusColor.set('var(--md-sys-color-primary)');
  }

  private startTab(tabIdx: number) {
    this.activeTab.set(tabIdx);
    this.activeLang.set(TABS[tabIdx].lang);
    this.visibleLines.set([]);
    this.isTyping.set(true);
    this.statusText.set('Parsing...');
    this.statusColor.set('var(--md-sys-color-on-surface-variant)');

    const lines = TABS[tabIdx].lines;
    let cumulativeDelay = 80;

    lines.forEach((line, i) => {
      const delay = cumulativeDelay;
      const t = setTimeout(() => {
        this.visibleLines.update((curr) => [...curr, line]);
        const pct = Math.round(((i + 1) / lines.length) * 100);
        if (pct >= 30 && pct < 60) {
          this.statusText.set('Compiling...');
          this.statusColor.set('#f4b77f');
        } else if (pct >= 60 && pct < 90) {
          this.statusText.set('Wiring ports...');
          this.statusColor.set('#8cc8ff');
        }
      }, delay);
      this.timeouts.push(t);

      cumulativeDelay += Math.round((line.speed ?? 120) * 0.6);
    });

    const td = setTimeout(() => {
      this.isTyping.set(false);
      this.statusText.set(tabIdx === 0 ? 'Build successful ✓' : 'Signals active ✓');
      this.statusColor.set('var(--md-sys-color-primary)');
    }, cumulativeDelay + 60);
    this.timeouts.push(td);
  }
}
