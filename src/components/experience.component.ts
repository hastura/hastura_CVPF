
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../directives/fade-in.directive';

interface Experience {
  company: string;
  role: string;
  period: string;
  type?: string;
  desc: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  template: `
    <section id="experience" class="py-24 bg-slate-950 relative">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center mb-16" appFadeIn>
          <h2 class="text-sm font-bold tracking-wider text-cyan-500 uppercase mb-3">Career Path</h2>
          <h3 class="text-3xl md:text-4xl font-bold text-white">Professional Journey</h3>
        </div>

        <div class="relative space-y-12">
          <!-- Vertical Line -->
          <div class="absolute left-4 md:left-1/2 top-4 bottom-4 w-0.5 bg-slate-800 -translate-x-1/2 md:translate-x-0 hidden md:block"></div>
          <div class="absolute left-4 top-4 bottom-4 w-0.5 bg-slate-800 md:hidden"></div>

          @for (job of experiences(); track job.company) {
            <div appFadeIn class="relative flex flex-col md:flex-row gap-8 items-start md:items-center group">
              
              <!-- Timeline Dot -->
              <div class="absolute left-4 md:left-1/2 w-4 h-4 bg-slate-950 border-4 border-cyan-500 rounded-full z-10 -translate-x-1.5 md:-translate-x-1/2 mt-1.5 md:mt-0"></div>

              <!-- Content Left (Date) -->
              <div class="md:w-1/2 md:text-right pl-12 md:pl-0 md:pr-12 order-1 md:order-1">
                <div class="md:hidden">
                   <!-- Mobile Layout: Role First -->
                   <h4 class="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{{ job.role }}</h4>
                   <p class="text-cyan-500 font-medium mb-1">{{ job.company }}</p>
                </div>
                <p class="text-sm font-mono text-slate-500 uppercase tracking-widest">{{ job.period }}</p>
                @if (job.type) {
                  <span class="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                    {{ job.type }}
                  </span>
                }
              </div>

              <!-- Content Right (Role & Desc) -->
              <div class="md:w-1/2 pl-12 md:pl-12 order-2 md:order-2">
                <div class="hidden md:block">
                  <h4 class="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{{ job.role }}</h4>
                  <p class="text-cyan-500 font-medium mb-4">{{ job.company }}</p>
                </div>
                
                <ul class="space-y-2">
                  @for (point of job.desc; track point) {
                    <li class="flex items-start text-slate-400 text-sm leading-relaxed">
                      <span class="mr-2 mt-1.5 h-1.5 w-1.5 bg-slate-600 rounded-full flex-shrink-0"></span>
                      {{ point }}
                    </li>
                  }
                </ul>
              </div>

            </div>
          }

        </div>
      </div>
    </section>
  `
})
export class ExperienceComponent {
  experiences = signal<Experience[]>([
    {
      company: 'Danamas (Sinarmas Group)',
      role: 'Product Design Lead',
      period: 'March 2023 – Jan 2025',
      desc: [
        'Led a high-performing design team, ensuring timely project completion.',
        'Developed scalable design systems and UX strategies prioritizing user needs.',
        'Collaborated with PMs and Tech leads to optimize processes.',
        'Oversaw improvements for Kawancicil.co.id.'
      ]
    },
    {
      company: 'Danamas',
      role: 'Product Manager (E-Notary)',
      period: 'July 2022 – March 2023',
      type: 'Contract',
      desc: [
        'Drove product ideation and stakeholder engagement for the e-notary app.',
        'Managed backlogs and synchronized roadmaps across products.',
        'Transitioned SLA timelines from manual to digital workflows.'
      ]
    },
    {
      company: 'Power Commerce Asia',
      role: 'Senior UI/UX Designer',
      period: 'Aug 2021 – June 2022',
      desc: [
        'Developed comprehensive UX strategies focusing on Information Architecture.',
        'Created design systems and UI libraries for consistency.',
        'Designed wireframes and user flows for all touchpoints.'
      ]
    },
    {
      company: 'Kawan Cicil (Fintech P2P)',
      role: 'UI/UX Lead',
      period: 'July 2020 – Jan 2021',
      type: 'Contract',
      desc: [
        'Led UX strategy and design for Fintech products.',
        'Conducted wireframing, usability testing, and design system dev.',
        'Aligned features with user needs alongside Product Managers.'
      ]
    }
  ]);
}
