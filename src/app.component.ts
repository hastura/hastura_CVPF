
import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar.component';
import { HeroComponent } from './components/hero.component';
import { AboutComponent } from './components/about.component';
import { ExperienceComponent } from './components/experience.component';
import { WorksComponent } from './components/works.component';
import { SkillsComponent } from './components/skills.component';
import { FooterComponent } from './components/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    WorksComponent,
    SkillsComponent,
    FooterComponent
  ],
  template: `
    <main class="bg-slate-950 min-h-screen">
      <app-navbar />
      <app-hero />
      <app-about />
      <app-experience />
      <app-works />
      <app-skills />
      <app-footer />
    </main>
  `
})
export class AppComponent {}
