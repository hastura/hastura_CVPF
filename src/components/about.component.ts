
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../directives/fade-in.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  template: `
    <section id="about" class="py-24 bg-slate-950 relative border-t border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <!-- Text Content -->
          <div appFadeIn class="order-2 lg:order-1">
            <h2 class="text-sm font-bold tracking-wider text-cyan-500 uppercase mb-3">About Me</h2>
            <h3 class="text-3xl md:text-4xl font-bold text-white mb-6">
              Bridging the gap between <span class="text-slate-500">Business Goals</span> & <span class="text-slate-500">User Needs</span>.
            </h3>
            
            <div class="space-y-6 text-lg text-slate-400 leading-relaxed font-inter">
              <p>
                I am a professional with over <strong class="text-white">8 years of experience</strong> in UI/UX design, UX strategy, product management, and graphic design.
              </p>
              <p>
                My career has taken me through notable companies such as <strong class="text-white">Lottemart Indonesia, Rumah123.com, and Sinarmas Group</strong> (Danamas). I focus on developing digital products that are not only visually engaging but also optimally functional.
              </p>
              <p>
                I excel in Cross-Functional Leadership and Product Strategy, translating complex business requirements into seamless digital experiences.
              </p>
            </div>

            <!-- Fun Fact Tag -->
            <div class="mt-8 inline-flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div class="h-10 w-10 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
              </div>
              <div>
                <p class="text-xs text-slate-500 uppercase font-bold">Beyond Design</p>
                <p class="text-white font-medium">I'm also a Rapper & Lyricist 🎤</p>
              </div>
            </div>
          </div>

          <!-- Visual/Stats -->
          <div appFadeIn class="order-1 lg:order-2">
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-slate-900/50 p-6 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                <div class="text-4xl font-bold text-white mb-2">8+</div>
                <div class="text-sm text-slate-400">Years Experience</div>
              </div>
              <div class="bg-slate-900/50 p-6 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-colors mt-8">
                <div class="text-4xl font-bold text-white mb-2">20+</div>
                <div class="text-sm text-slate-400">Projects Delivered</div>
              </div>
              <div class="bg-slate-900/50 p-6 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-colors">
                <div class="text-4xl font-bold text-white mb-2">100%</div>
                <div class="text-sm text-slate-400">Commitment</div>
              </div>
              <div class="bg-slate-900/50 p-6 rounded-3xl border border-white/5 hover:border-cyan-500/30 transition-colors mt-8">
                <div class="text-4xl font-bold text-white mb-2">3</div>
                <div class="text-sm text-slate-400">Core Disciplines</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class AboutComponent {}
