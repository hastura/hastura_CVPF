
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../directives/fade-in.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  template: `
    <section id="skills" class="py-24 bg-slate-900/50 relative">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="text-center mb-16" appFadeIn>
          <h2 class="text-sm font-bold tracking-wider text-cyan-500 uppercase mb-3">Expertise</h2>
          <h3 class="text-3xl md:text-4xl font-bold text-white">Tools & Technologies</h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <!-- Design -->
          <div appFadeIn class="bg-slate-950 p-8 rounded-3xl border border-white/5 hover:border-pink-500/30 transition-all duration-300 group">
            <div class="h-12 w-12 bg-pink-500/10 rounded-xl flex items-center justify-center text-pink-500 mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
              </svg>
            </div>
            <h4 class="text-xl font-bold text-white mb-6">Design</h4>
            <div class="flex flex-wrap gap-2">
              @for (tool of designTools(); track tool) {
                <span class="px-3 py-1 bg-pink-500/10 text-pink-300 rounded text-sm font-medium border border-pink-500/10">{{ tool }}</span>
              }
            </div>
          </div>

          <!-- Product Management -->
          <div appFadeIn class="bg-slate-950 p-8 rounded-3xl border border-white/5 hover:border-blue-500/30 transition-all duration-300 group">
            <div class="h-12 w-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-500 mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </div>
            <h4 class="text-xl font-bold text-white mb-6">Product Management</h4>
            <div class="flex flex-wrap gap-2">
              @for (tool of pmTools(); track tool) {
                <span class="px-3 py-1 bg-blue-500/10 text-blue-300 rounded text-sm font-medium border border-blue-500/10">{{ tool }}</span>
              }
            </div>
          </div>

          <!-- Productivity & Tech -->
          <div appFadeIn class="bg-slate-950 p-8 rounded-3xl border border-white/5 hover:border-yellow-500/30 transition-all duration-300 group">
            <div class="h-12 w-12 bg-yellow-500/10 rounded-xl flex items-center justify-center text-yellow-500 mb-6 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <h4 class="text-xl font-bold text-white mb-6">Tech & Productivity</h4>
            <div class="flex flex-wrap gap-2">
              @for (tool of otherTools(); track tool) {
                <span class="px-3 py-1 bg-yellow-500/10 text-yellow-300 rounded text-sm font-medium border border-yellow-500/10">{{ tool }}</span>
              }
            </div>
          </div>

        </div>
      </div>
    </section>
  `
})
export class SkillsComponent {
  designTools = signal(['Figma', 'Sketch', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe AE', 'Zeplin', 'Draw.io']);
  pmTools = signal(['Jira', 'Confluence', 'Miro', 'Linear', 'AirFocus', 'Hotjar', 'Google Analytics']);
  otherTools = signal(['HTML/CSS Basic', 'Google Workspace', 'Microsoft Office', 'Generative AI', 'Notion']);
}
