
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="bg-slate-950 py-12 border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-white mb-6">Let's create something meaningful together.</h2>
        <a href="mailto:hastura.ronnie@gmail.com" class="text-cyan-400 text-xl font-medium hover:underline mb-8 block">
          hastura.ronnie@gmail.com
        </a>
        <div class="flex justify-center space-x-6 mb-8">
           <!-- Placeholder Social Links -->
           <a href="#" class="text-slate-500 hover:text-white transition-colors">LinkedIn</a>
           <a href="#" class="text-slate-500 hover:text-white transition-colors">Dribbble</a>
           <a href="#" class="text-slate-500 hover:text-white transition-colors">Instagram</a>
        </div>
        <p class="text-slate-600 text-sm">
          &copy; {{ currentYear }} Ronnie Hastura. All rights reserved.
        </p>
      </div>
    </footer>
  `
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
