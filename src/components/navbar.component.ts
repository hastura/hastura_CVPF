
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-20">
          <div class="flex-shrink-0 cursor-pointer" (click)="scrollTo('hero')">
            <span class="text-2xl font-bold tracking-tight text-white">
              RH<span class="text-cyan-500">.</span>
            </span>
          </div>
          
          <!-- Desktop Menu -->
          <div class="hidden md:block">
            <div class="ml-10 flex items-baseline space-x-8">
              <button (click)="scrollTo('about')" class="hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">About</button>
              <button (click)="scrollTo('experience')" class="hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Experience</button>
              <button (click)="scrollTo('works')" class="hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Works</button>
              <button (click)="scrollTo('skills')" class="hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors">Skills</button>
              <a href="mailto:hastura.ronnie@gmail.com" class="bg-white text-slate-950 hover:bg-cyan-400 px-5 py-2.5 rounded-full text-sm font-bold transition-all">
                Let's Talk
              </a>
            </div>
          </div>

          <!-- Mobile menu button -->
          <div class="md:hidden">
            <button (click)="toggleMenu()" class="text-gray-300 hover:text-white p-2">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                @if (!isOpen()) {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                } @else {
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Menu -->
      @if (isOpen()) {
        <div class="md:hidden bg-slate-900 border-b border-white/10">
          <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button (click)="scrollToMobile('about')" class="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium">About</button>
            <button (click)="scrollToMobile('experience')" class="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium">Experience</button>
            <button (click)="scrollToMobile('works')" class="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium">Works</button>
            <button (click)="scrollToMobile('skills')" class="text-gray-300 hover:text-white block w-full text-left px-3 py-2 rounded-md text-base font-medium">Skills</button>
            <a href="mailto:hastura.ronnie@gmail.com" class="block w-full text-center mt-4 bg-cyan-500 text-white px-5 py-3 rounded-lg font-bold">
              Contact Me
            </a>
          </div>
        </div>
      }
    </nav>
  `
})
export class NavbarComponent {
  isOpen = signal(false);

  toggleMenu() {
    this.isOpen.update(v => !v);
  }

  scrollTo(id: string) {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToMobile(id: string) {
    this.scrollTo(id);
    this.isOpen.set(false);
  }
}
