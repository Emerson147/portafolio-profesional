import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainLayoutComponent } from '../../layouts/main-layout/main-layout.component';
import { HeroSectionComponent } from '../../shared/organisms/hero-section/hero-section.component';
import { AboutSectionComponent } from '../../shared/organisms/about-section/about-section.component';
import { ProcessSectionComponent } from '../../shared/organisms/process-section/process-section.component';
import { ProjectsSectionComponent } from '../../shared/organisms/projects-section/projects-section.component';
import { StackSectionComponent } from '../../shared/organisms/stack-section/stack-section.component';
import { ServicesSectionComponent } from '../../shared/organisms/services-section/services-section.component';
import { ContactSectionComponent } from '../../shared/organisms/contact-section/contact-section.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    MainLayoutComponent,
    HeroSectionComponent,
    AboutSectionComponent,
    ProcessSectionComponent,
    ProjectsSectionComponent,
    StackSectionComponent,
    ServicesSectionComponent,
    ContactSectionComponent,
  ],
  template: `
    <app-main-layout>
      <main id="main-content">
        <app-hero-section />
        <app-about-section />
        <app-process-section />
        <app-projects-section />
        <app-stack-section />
        <app-services-section />
        <app-contact-section />
      </main>
    </app-main-layout>
  `,
  styles: [
    `
      :host {
        display: block;
      }
    `,
  ],
})
export class HomePageComponent {}
