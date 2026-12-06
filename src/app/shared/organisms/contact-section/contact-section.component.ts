import { Component, inject, signal, computed, effect, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../../../core/services/contact.service';
import { TranslateService } from '../../../core/services/translate.service';
import { IconComponent, MaterialIconName } from '../../atoms/icon/icon.component';
import { SectionHeaderComponent } from '../../atoms/section-header/section-header.component';

interface ContactLink {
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
          [title]="i18n.t().contact.title"
          [subtitle]="i18n.t().contact.subtitle"
        />

        <div class="grid lg:grid-cols-[1fr_1.45fr] gap-10 lg:gap-14 items-start">
          <!-- Left: Contact Info -->
          <div class="space-y-6">
            <div class="inline-flex items-center gap-2.5 text-body-md text-main font-medium">
              <app-icon name="schedule" [size]="18" class="text-primary shrink-0" />
              <span>{{ i18n.t().contact.status_available }}</span>
            </div>

            <div class="space-y-3">
              @for (link of contactLinks(); track link.href) {
                <a
                  [href]="link.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="card-tonal state-layer focus-ring-m3 flex items-center gap-4 p-4 rounded-[20px] no-underline group"
                >
                  <div
                    class="w-11 h-11 rounded-m3-full bg-surface-box flex items-center justify-center shrink-0 text-primary"
                  >
                    <app-icon [name]="link.icon" [size]="20" />
                  </div>
                  <div class="min-w-0">
                    <p class="font-mono text-label-md text-muted">
                      {{ link.label }}
                    </p>
                    <p class="text-title-sm-emphasized text-main group-hover:text-primary transition-colors truncate">
                      {{ link.value }}
                    </p>
                  </div>
                </a>
              }
            </div>

            <p class="inline-flex items-center gap-2 font-mono text-label-md text-muted pt-2">
              <app-icon name="location_on" [size]="16" class="text-muted shrink-0" />
              <span>{{ i18n.t().contact.location }}</span>
            </p>
          </div>

          <!-- Right: Borderless Tonal Form -->
          <div class="rounded-[28px] bg-surface-low p-7 sm:p-9">
            @if (submitStatus() === 'success') {
              <div
                role="status"
                aria-live="polite"
                class="flex flex-col items-center justify-center py-12 text-center"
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
              <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="space-y-5" novalidate>
                <div class="grid md:grid-cols-2 gap-5">
                  <div>
                    <label
                      for="name"
                      class="block text-label-lg-emphasized text-main mb-1.5"
                    >
                      {{ i18n.t().contact.name_label }}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      formControlName="name"
                      autocomplete="name"
                      required
                      [attr.aria-invalid]="isFieldInvalid('name')"
                      [attr.aria-describedby]="isFieldInvalid('name') ? 'name-error' : null"
                      class="w-full min-h-12 bg-surface-lowest border border-outline-sub rounded-m3-md px-4 py-3 text-body-md text-main placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors duration-200"
                      [placeholder]="i18n.t().contact.name_placeholder"
                    />
                    @if (isFieldInvalid('name')) {
                      <span id="name-error" class="block text-error text-label-md mt-1.5">
                        {{ i18n.t().contact.error_name }}
                      </span>
                    }
                  </div>

                  <div>
                    <label
                      for="email"
                      class="block text-label-lg-emphasized text-main mb-1.5"
                    >
                      {{ i18n.t().contact.email_field_label }}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      formControlName="email"
                      autocomplete="email"
                      required
                      [attr.aria-invalid]="isFieldInvalid('email')"
                      [attr.aria-describedby]="isFieldInvalid('email') ? 'email-error' : null"
                      class="w-full min-h-12 bg-surface-lowest border border-outline-sub rounded-m3-md px-4 py-3 text-body-md text-main placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors duration-200"
                      [placeholder]="i18n.t().contact.email_placeholder"
                    />
                    @if (isFieldInvalid('email')) {
                      <span id="email-error" class="block text-error text-label-md mt-1.5">
                        {{ i18n.t().contact.error_email }}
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
                    class="w-full min-h-12 bg-surface-lowest border border-outline-sub rounded-m3-md px-4 py-3 text-body-md text-main placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors duration-200"
                    [placeholder]="i18n.t().contact.subject_placeholder"
                  />
                </div>

                <div>
                  <label
                    for="message"
                    class="block text-label-lg-emphasized text-main mb-1.5"
                  >
                    {{ i18n.t().contact.message_label }}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    formControlName="message"
                    rows="5"
                    required
                    minlength="10"
                    [attr.aria-invalid]="isFieldInvalid('message')"
                    [attr.aria-describedby]="isFieldInvalid('message') ? 'message-error' : null"
                    class="w-full bg-surface-lowest border border-outline-sub rounded-m3-md px-4 py-3 text-body-md text-main placeholder:text-muted/60 focus:border-primary focus:outline-none transition-colors duration-200 resize-y"
                    [placeholder]="i18n.t().contact.message_placeholder"
                  ></textarea>
                  @if (isFieldInvalid('message')) {
                    <span id="message-error" class="block text-error text-label-md mt-1.5">
                      {{ i18n.t().contact.error_message }}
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
    `,
  ],
})
export class ContactSectionComponent {
  private platformId = inject(PLATFORM_ID);
  private fb = inject(FormBuilder);
  private contactSvc = inject(ContactService);
  i18n = inject(TranslateService);

  constructor() {
    effect(() => {
      const draft = this.contactSvc.subjectDraft?.();
      if (!draft) return;
      this.submitStatus.set('idle');
      this.contactForm.patchValue({ subject: draft.text });
      if (isPlatformBrowser(this.platformId)) {
        document.getElementById('name')?.focus({ preventScroll: true });
      }
    });
  }

  contactLinks = computed<ContactLink[]>(() => {
    const t = this.i18n.t().contact;
    return [
      {
        label: t.email_label,
        value: 'emersontec147@gmail.com',
        href: 'mailto:emersontec147@gmail.com',
        icon: 'mail',
      },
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

  isFieldInvalid(field: string): boolean {
    const f = this.contactForm.get(field);
    return !!(f && f.invalid && (f.dirty || f.touched));
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.submitStatus.set('loading');
    this.contactSvc.sendMessage(this.contactForm.value).subscribe({
      next: (ok) => {
        if (ok) {
          this.submitStatus.set('success');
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
    this.contactForm.reset();
  }
}
