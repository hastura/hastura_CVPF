
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../directives/fade-in.directive';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  template: `
    <section id="hero" class="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <!-- Background Elements -->
      <div class="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div class="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[100px]"></div>
        <div class="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]"></div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div appFadeIn class="space-y-6">
          <div class="inline-flex items-center space-x-2 bg-slate-900/50 border border-white/10 rounded-full px-4 py-1.5 mb-6">
            <span class="relative flex h-2 w-2">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <span class="text-sm font-medium text-slate-300 tracking-wide uppercase">Open to Opportunities</span>
          </div>

          <h1 class="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Product Design <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Lead</span> &<br>
            Product <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Manager</span>
          </h1>

          <p class="mt-6 text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed">
            "Crafting Intuitive Digital Experiences That Drive Impact"
          </p>

          <p class="mt-4 text-slate-500 text-sm italic font-inter">
            "It's not the gun, but the man behind the gun."
          </p>

          <div class="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button (click)="scrollToWorks()" class="group relative px-8 py-4 bg-white text-slate-950 rounded-full font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
              View Selected Work
              <span class="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                →
              </span>
            </button>
            <a href="#" class="px-8 py-4 bg-transparent border border-slate-700 text-white rounded-full font-medium text-lg hover:bg-slate-900 hover:border-slate-500 transition-all flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download CV
            </a>
          </div>
        </div>

      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  `
})
export class HeroComponent {
  scrollToWorks() {
    document.getElementById('works')?.scrollIntoView({ behavior: 'smooth' });
  }
}
