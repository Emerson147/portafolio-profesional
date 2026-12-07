import { Component, inject, signal, computed, effect, OnDestroy, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../../../core/services/contact.service';
import { TranslateService } from '../../../core/services/translate.service';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

interface SocialLink {
  label: string;
  value: string;
  href: string;
  icon: MaterialIconName;
}

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, IconComponent, SectionHeaderComponent],
  template: `
    <section id="contact-form" class="py-16 md:py-24 px-6 bg-transparent">
      <div class="max-w-6xl mx-auto">
        <app-section-header
          index="06"
          [kicker]="i18n.t().contact.kicker"
          [title]="i18n.t().contact.title"
          [subtitle]="i18n.t().contact.subtitle"
        />

        <div class="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] gap-8 lg:gap-14 items-stretch">
          <!-- Left: Contact Channels & Availability -->
          <div class="flex flex-col justify-between gap-6 min-w-0">
            <div class="space-y-4 min-w-0">
              <div class="inline-flex items-center gap-2.5 text-body-md text-main font-medium">
                <span class="w-2 h-2 rounded-full bg-primary" aria-hidden="true"></span>
                <span>{{ i18n.t().contact.status_available }}</span>
              </div>

              <div class="space-y-3">
                <!-- Direct Email with One-Click Copy -->
                <div
                  class="rounded-[20px] bg-surface-low p-3.5 sm:p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-3 min-w-0 transition-colors duration-200 hover:bg-surface-box/75"
                >
                  <a
                    href="mailto:emersontec147@gmail.com"
                    class="focus-ring-m3 flex items-center gap-3 sm:gap-4 min-w-0 flex-1 no-underline rounded-[12px] group"
                  >
                    <div
                      class="w-9 h-9 sm:w-11 sm:h-11 rounded-m3-full bg-surface flex items-center justify-center shrink-0 text-primary"
                    >
                      <app-icon name="mail" [size]="19" />
                    </div>
                    <div class="min-w-0">
                      <p class="font-mono text-label-md text-muted">
                        {{ i18n.t().contact.email_label }}
                      </p>
                      <p
                        class="text-[13.5px] sm:text-title-sm-emphasized text-main group-hover:text-primary transition-colors truncate"
                      >
                        emersontec147@gmail.com
                      </p>
                    </div>
                  </a>

                  <button
                    type="button"
                    (click)="copyEmail()"
                    [attr.aria-label]="i18n.t().contact.copy_email_aria"
                    class="state-layer focus-ring-m3 shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-m3-full bg-surface text-main hover:bg-primary-box hover:text-on-primary-box font-mono text-label-sm font-semibold cursor-pointer transition-colors duration-200"
                  >
                    <app-icon [name]="emailCopied() ? 'check' : 'content_copy'" [size]="15" />
                    <span>{{ emailCopied() ? i18n.t().contact.copied : i18n.t().contact.copy_email }}</span>
                  </button>
                  <span class="sr-only" aria-live="polite">
                    {{ emailCopied() ? i18n.t().contact.copied : '' }}
                  </span>
                </div>

                @for (link of socialLinks(); track link.href) {
                  <a
                    [href]="link.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="card-tonal state-layer focus-ring-m3 flex items-center gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-[20px] min-w-0 no-underline group"
                  >
                    <div
                      class="w-9 h-9 sm:w-11 sm:h-11 rounded-m3-full bg-surface-box flex items-center justify-center shrink-0 text-primary"
                    >
                      <app-icon [name]="link.icon" [size]="19" />
                    </div>
                    <div class="min-w-0 flex-1">
                      <p class="font-mono text-label-md text-muted">
                        {{ link.label }}
                      </p>
                      <p
                        class="text-[13.5px] sm:text-title-sm-emphasized text-main group-hover:text-primary transition-colors truncate"
                      >
                        {{ link.value }}
                      </p>
                    </div>
                    <app-icon
                      name="arrowUpRight"
                      [size]="16"
                      class="text-muted group-hover:text-primary shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                }
              </div>
            </div>

            <!-- Balanced Availability & Response Strip -->
            <div class="rounded-[20px] bg-surface-low p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
              <div>
                <p class="font-mono text-[11.5px] text-muted mb-1">
                  {{ i18n.t().contact.availability_label }}
                </p>
                <p class="text-body-md font-semibold text-main">
                  {{ i18n.t().contact.availability_value }}
                </p>
              </div>
              <div>
                <p class="font-mono text-[11.5px] text-muted mb-1">
                  {{ i18n.t().contact.response_label }}
                </p>
                <p class="text-body-md font-semibold text-primary inline-flex items-center gap-1.5">
                  <app-icon name="schedule" [size]="16" />
                  <span>{{ i18n.t().contact.response_value }}</span>
                </p>
              </div>
            </div>
          </div>

          <!-- Right: Borderless Tonal Form -->
          <div class="rounded-[24px] sm:rounded-[28px] bg-surface-low p-5 sm:p-8 md:p-9 min-w-0">
            @if (submitStatus() === 'success') {
              <div
                role="status"
                aria-live="polite"
                class="flex flex-col items-center justify-center py-12 text-center h-full"
              >
                <div
                  class="w-16 h-16 rounded-m3-full bg-primary-box text-on-primary-box flex items-center justify-center mb-5"
                >
                  <app-icon name="check" [size]="28" />
                </div>
                <h3 class="text-headline-sm-emphasized text-main font-bold mb-2">
                  {{ i18n.t().contact.success_title }}
                </h3>
                <p class="text-body-md text-muted mb-8 max-w-sm leading-relaxed">
                  {{ i18n.t().contact.success_body }}
                </p>
                <button
                  type="button"
                  (click)="resetForm()"
                  class="btn-m3 btn-m3-outlined focus-ring-m3"
                >
                  {{ i18n.t().contact.success_again }}
                </button>
              </div>
            } @else {
              <form
                [formGroup]="contactForm"
                (ngSubmit)="onSubmit()"
                aria-labelledby="contact-form-heading"
                class="space-y-5"
                novalidate
              >
                <h3 id="contact-form-heading" class="sr-only">
                  {{ i18n.t().contact.title }}
                </h3>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div class="min-w-0">
                    <label
                      for="name"
                      class="block text-label-lg-emphasized text-main mb-1.5"
                    >
                      {{ i18n.t().contact.name_label }}
                      <span class="text-primary" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      formControlName="name"
                      autocomplete="name"
                      enterkeyhint="next"
                      required
                      [attr.aria-invalid]="isFieldInvalid('name') ? 'true' : 'false'"
                      [attr.aria-describedby]="isFieldInvalid('name') ? 'name-error' : null"
                      [class]="inputClass('name')"
                      [placeholder]="i18n.t().contact.name_placeholder"
                    />
                    @if (isFieldInvalid('name')) {
                      <span
                        id="name-error"
                        class="flex items-center gap-1.5 text-error text-label-md mt-1.5"
                      >
                        <app-icon name="warning" [size]="15" />
                        <span>{{ i18n.t().contact.error_name }}</span>
                      </span>
                    }
                  </div>

                  <div class="min-w-0">
                    <label
                      for="email"
                      class="block text-label-lg-emphasized text-main mb-1.5"
                    >
                      {{ i18n.t().contact.email_field_label }}
                      <span class="text-primary" aria-hidden="true">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      formControlName="email"
                      autocomplete="email"
                      autocorrect="off"
                      autocapitalize="none"
                      spellcheck="false"
                      enterkeyhint="next"
                      required
                      [attr.aria-invalid]="isFieldInvalid('email') ? 'true' : 'false'"
                      [attr.aria-describedby]="isFieldInvalid('email') ? 'email-error' : null"
                      [class]="inputClass('email')"
                      [placeholder]="i18n.t().contact.email_placeholder"
                    />
                    @if (isFieldInvalid('email')) {
                      <span
                        id="email-error"
                        class="flex items-center gap-1.5 text-error text-label-md mt-1.5"
                      >
                        <app-icon name="warning" [size]="15" />
                        <span>{{ i18n.t().contact.error_email }}</span>
                      </span>
                    }
                  </div>
                </div>

                <div>
                  <label
                    for="subject"
                    class="block text-label-lg-emphasized text-main mb-1.5"
                  >
                    {{ i18n.t().contact.subject_label }}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    formControlName="subject"
                    enterkeyhint="next"
                    [class]="inputClass('subject')"
                    [placeholder]="i18n.t().contact.subject_placeholder"
                  />
                </div>

                <div>
                  <label
                    for="message"
                    class="block text-label-lg-emphasized text-main mb-1.5"
                  >
                    {{ i18n.t().contact.message_label }}
                    <span class="text-primary" aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    formControlName="message"
                    rows="5"
                    required
                    minlength="10"
                    [attr.aria-invalid]="isFieldInvalid('message') ? 'true' : 'false'"
                    [attr.aria-describedby]="isFieldInvalid('message') ? 'message-error' : null"
                    [class]="inputClass('message') + ' resize-y'"
                    [placeholder]="i18n.t().contact.message_placeholder"
                  ></textarea>
                  @if (isFieldInvalid('message')) {
                    <span
                      id="message-error"
                      class="flex items-center gap-1.5 text-error text-label-md mt-1.5"
                    >
                      <app-icon name="warning" [size]="15" />
                      <span>{{ i18n.t().contact.error_message }}</span>
                    </span>
                  }
                </div>

                @if (submitStatus() === 'error') {
                  <div
                    role="alert"
                    class="flex items-start gap-3 p-4 rounded-m3-md bg-error-box text-on-error-box text-body-sm"
                  >
                    <app-icon name="warning" [size]="20" class="shrink-0 mt-0.5" />
                    <div>
                      <p class="font-semibold">{{ i18n.t().contact.error_title }}</p>
                      <p class="mt-0.5 opacity-90">{{ i18n.t().contact.error_body }}</p>
                    </div>
                  </div>
                }

                <div class="pt-1">
                  <button
                    type="submit"
                    [disabled]="submitStatus() === 'loading'"
                    class="btn-m3 btn-m3-filled focus-ring-m3 w-full min-h-12"
                  >
                    @if (submitStatus() === 'loading') {
                      <svg
                        class="animate-spin h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          class="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          stroke-width="4"
                        ></circle>
                        <path
                          class="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span>{{ i18n.t().contact.sending }}</span>
                    } @else {
                      <span>{{ i18n.t().contact.submit }}</span>
                      <app-icon name="send" [size]="16" />
                    }
                  </button>
                </div>
              </form>
            }
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
      }

      .contact-field:focus-visible {
        outline: 2px solid transparent;
        border-color: var(--md-sys-color-primary);
        border-radius: var(--md-sys-shape-corner-medium);
        box-shadow: 0 0 0 3px color-mix(in oklab, var(--md-sys-color-primary) 22%, transparent);
      }

      .contact-field--invalid:focus-visible {
        border-color: var(--md-sys-color-error);
        box-shadow: 0 0 0 3px color-mix(in oklab, var(--md-sys-color-error) 22%, transparent);
      }

      @media (forced-colors: active) {
        .contact-field:focus-visible {
          outline: 3px solid Highlight;
          outline-offset: 2px;
          box-shadow: none;
        }
      }
    `,
  ],
})
export class ContactSectionComponent implements OnDestroy {
  private platformId = inject(PLATFORM_ID);
  private fb = inject(FormBuilder);
  private contactSvc = inject(ContactService);
  i18n = inject(TranslateService);

  private copyTimer: ReturnType<typeof setTimeout> | null = null;

  emailCopied = signal(false);
  submitAttempted = signal(false);

  socialLinks = computed<SocialLink[]>(() => {
    const t = this.i18n.t().contact;
    return [
      {
        label: t.github_label,
        value: 'github.com/Emerson147',
        href: 'https://github.com/Emerson147',
        icon: 'github',
      },
      {
        label: t.linkedin_label,
        value: 'linkedin.com/in/migattedev',
        href: 'https://www.linkedin.com/in/migattedev',
        icon: 'linkedin',
      },
    ];
  });

  contactForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    subject: [''],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  submitStatus = signal<'idle' | 'loading' | 'success' | 'error'>('idle');

  constructor() {
    effect(() => {
      const draft = this.contactSvc.subjectDraft?.();
      if (!draft) return;
      this.submitStatus.set('idle');
      this.submitAttempted.set(false);
      this.contactForm.patchValue({ subject: draft.text });
      this.contactForm.get('name')?.markAsUntouched();
      if (isPlatformBrowser(this.platformId)) {
        document.getElementById('name')?.focus({ preventScroll: true });
      }
    });
  }

  ngOnDestroy() {
    if (this.copyTimer) {
      clearTimeout(this.copyTimer);
    }
  }

  isFieldInvalid(field: string): boolean {
    const f = this.contactForm.get(field);
    if (!f || !f.invalid) return false;
    return this.submitAttempted() || (f.dirty && f.touched);
  }

  inputClass(field: string): string {
    const base =
      'contact-field w-full min-h-12 bg-surface border-[1.5px] rounded-m3-md px-4 py-3 text-[16px] text-main placeholder:text-muted/65 transition-[border-color,box-shadow,background-color] duration-200';
    if (this.isFieldInvalid(field)) {
      return `${base} contact-field--invalid border-error`;
    }
    return `${base} border-outline-sub hover:border-outline`;
  }

  async copyEmail() {
    if (!isPlatformBrowser(this.platformId)) return;
    try {
      await navigator.clipboard?.writeText('emersontec147@gmail.com');
    } catch {
      // Clipboard unavailable in restricted contexts; still provide quiet confirmation fallback
    }
    this.emailCopied.set(true);
    if (this.copyTimer) clearTimeout(this.copyTimer);
    this.copyTimer = setTimeout(() => {
      this.emailCopied.set(false);
      this.copyTimer = null;
    }, 2200);
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.submitAttempted.set(true);
      this.contactForm.markAllAsTouched();
      if (isPlatformBrowser(this.platformId)) {
        const firstInvalid = ['name', 'email', 'message'].find(
          (k) => this.contactForm.get(k)?.invalid,
        );
        if (firstInvalid) {
          document.getElementById(firstInvalid)?.focus();
        }
      }
      return;
    }

    this.submitStatus.set('loading');
    this.contactSvc.sendMessage(this.contactForm.value).subscribe({
      next: (ok) => {
        if (ok) {
          this.submitStatus.set('success');
          this.submitAttempted.set(false);
          this.contactForm.reset();
        } else {
          this.submitStatus.set('error');
        }
      },
      error: () => {
        this.submitStatus.set('error');
      },
    });
  }

  resetForm() {
    this.submitStatus.set('idle');
    this.submitAttempted.set(false);
    this.contactForm.reset();
  }
}
