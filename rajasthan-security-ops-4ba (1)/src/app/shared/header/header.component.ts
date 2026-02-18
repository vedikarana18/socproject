import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [DatePipe],
  template: `
    <header class="bg-gov-navy text-white py-4 border-b-4 border-gov-blue">
      <div class="container-gov">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <!-- Government Identity -->
          <div class="flex items-center gap-2">
            <div class="w-10 h-10 bg-gov-blue rounded-full flex items-center justify-center font-bold text-sm">
              IN
            </div>
            <div>
              <div class="text-sm font-semibold">Government of Rajasthan</div>
              <div class="text-xs opacity-90">Department of Information Technology & Communication</div>
            </div>
          </div>

          <!-- Accessibility Controls -->
          <div class="flex items-center gap-2 text-xs md:text-sm" role="toolbar" aria-label="Accessibility controls">
            <button
              class="px-2 md:px-3 py-1 bg-white text-gov-text rounded font-medium hover:bg-gov-light-grey focus-ring"
              aria-label="Increase text size"
              title="Increase font size">
              A<span class="text-sm">+</span>
            </button>
            <button
              class="px-2 md:px-3 py-1 bg-white text-gov-text rounded font-medium hover:bg-gov-light-grey focus-ring"
              aria-label="Default text size"
              title="Reset font size">
              A
            </button>
            <button
              class="px-2 md:px-3 py-1 bg-white text-gov-text rounded font-medium hover:bg-gov-light-grey focus-ring"
              aria-label="Decrease text size"
              title="Decrease font size">
              A<span class="text-xs">−</span>
            </button>
            <div class="w-px h-5 bg-white opacity-30 mx-1"></div>
            <button
              class="px-2 md:px-3 py-1 bg-white text-gov-text rounded font-medium hover:bg-gov-light-grey focus-ring whitespace-nowrap"
              aria-label="Toggle high contrast"
              title="Toggle high contrast mode">
              🔲 <span class="hidden md:inline">High Contrast</span>
            </button>
          </div>
        </div>

        <!-- Last Updated -->
        <div class="text-xs opacity-75 mt-3 border-t border-white/20 pt-3">
          Last Updated: {{ currentDate | date: 'dd MMM yyyy' }}
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  currentDate = new Date();
}
