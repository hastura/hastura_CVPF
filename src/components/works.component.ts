
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../directives/fade-in.directive';

interface Project {
  title: string;
  subtitle: string;
  desc: string;
  tags: string[];
  image: string;
  cols: string; // Tailwind col-span class
  theme: string; // Color theme for hover
}

@Component({
  selector: 'app-works',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  template: `
    <section id="works" class="py-24 bg-slate-950 relative border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="flex flex-col md:flex-row justify-between items-end mb-12" appFadeIn>
          <div>
            <h2 class="text-sm font-bold tracking-wider text-cyan-500 uppercase mb-3">Portfolio</h2>
            <h3 class="text-3xl md:text-4xl font-bold text-white">Selected Works</h3>
            <p class="mt-2 text-slate-400">Highlights from Fintech, SaaS, and Catering Tech.</p>
          </div>
        </div>

        <!-- Bento Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
          
          @for (project of projects(); track project.title) {
            <div appFadeIn [class]="'group relative rounded-3xl overflow-hidden bg-slate-900 border border-white/10 hover:border-white/20 transition-all duration-500 ' + project.cols">
              
              <!-- Background Image overlay -->
              <div class="absolute inset-0 z-0">
                <img [src]="project.image" alt="Project visual" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-40">
                <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>
              </div>

              <!-- Content -->
              <div class="relative z-10 h-full flex flex-col justify-end p-8">
                
                <div class="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div class="flex flex-wrap gap-2 mb-3">
                    @for (tag of project.tags; track tag) {
                      <span class="px-2 py-1 bg-white/10 backdrop-blur-sm rounded text-xs font-medium text-white border border-white/10">
                        {{ tag }}
                      </span>
                    }
                  </div>
                  
                  <h4 class="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">{{ project.title }}</h4>
                  <p class="text-lg text-slate-300 mb-2 font-medium">{{ project.subtitle }}</p>
                  
                  <p class="text-slate-400 text-sm line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75">
                    {{ project.desc }}
                  </p>
                </div>

                <!-- Action Icon -->
                <div class="absolute top-6 right-6 p-3 bg-white/5 rounded-full backdrop-blur-sm group-hover:bg-cyan-500 group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>

              </div>
            </div>
          }

        </div>

      </div>
    </section>
  `
})
export class WorksComponent {
  projects = signal<Project[]>([
    {
      title: 'Danamas E-Notary',
      subtitle: 'Internal Platform & Operations',
      desc: 'Digital platform for Notary partners to reduce SLA timelines. Streamlines scheduling, document tracking, and the "Roya Process".',
      tags: ['Product Management', 'SaaS', 'Ops Tech'],
      image: 'https://picsum.photos/id/1/800/800', // Placeholder: Represents Tech/Coding
      cols: 'md:col-span-2',
      theme: 'cyan'
    },
    {
      title: 'Redkendi',
      subtitle: 'Catering Ecosystem',
      desc: 'Platform-driven company transforming catering supply chains. Integrated apps for Caterers, Customers, and Suppliers (Red, Green, Yellow apps).',
      tags: ['UI/UX Strategy', 'Marketplace', 'Mobile'],
      image: 'https://picsum.photos/id/429/600/800', // Placeholder: Food/Market
      cols: 'md:col-span-1',
      theme: 'red'
    },
    {
      title: 'HumaHire',
      subtitle: 'Recruitment Platform',
      desc: 'Malaysian startup platform connecting companies, agents, and job seekers. Transparent digital recruitment process.',
      tags: ['Product Strategy', 'HR Tech', 'Dashboard'],
      image: 'https://picsum.photos/id/60/600/800', // Placeholder: Office/Work
      cols: 'md:col-span-1',
      theme: 'green'
    },
    {
      title: 'Kawan Cicil',
      subtitle: 'Fintech P2P Lending',
      desc: 'Dedicated applications for Lenders and Borrowers. Served individual investors and institutional entities for financing.',
      tags: ['Fintech', 'Mobile App', 'Financial UX'],
      image: 'https://picsum.photos/id/20/800/800', // Placeholder: Notes/Finance
      cols: 'md:col-span-2',
      theme: 'blue'
    }
  ]);
}
