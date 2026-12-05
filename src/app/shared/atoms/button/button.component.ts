import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconComponent } from '../icon/icon.component';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, IconComponent],
  template: `
    <a
      [href]="href()"
      [class]="buttonClasses()"
      [target]="target()"
      [rel]="target() === '_blank' ? 'noopener noreferrer' : null"
      [attr.download]="download() || null"
    >
      <ng-content />
      @if (showArrow()) {
        <app-icon
          name="arrowUpRight"
          [size]="16"
          class="transition-transform duration-200 ease-m3-standard group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      }
    </a>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
    `,
  ],
})
export class ButtonComponent {
  variant = input<ButtonVariant>('primary');
  href = input<string>('#');
  showArrow = input<boolean>(false);
  target = input<string>('_self');
  download = input<string>('');

  buttonClasses = computed<string>(() => {
    const map: Record<ButtonVariant, string> = {
      primary: 'group btn-m3 btn-m3-filled focus-ring-m3',
      secondary: 'group btn-m3 btn-m3-tonal focus-ring-m3',
      outline: 'group btn-m3 btn-m3-outlined focus-ring-m3',
      text: 'group btn-m3 btn-m3-text focus-ring-m3',
    };
    return map[this.variant()];
  });
}
