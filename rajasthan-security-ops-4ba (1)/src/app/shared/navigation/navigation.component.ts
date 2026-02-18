import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface NavItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <nav
      class="sticky top-0 z-40 bg-gov-blue shadow-lg border-b-2 border-gov-blue-dark"
      role="navigation"
      aria-label="Main navigation">
      <div class="container-gov">
        <div class="flex items-center justify-between h-16">
          <!-- Logo -->
          <a 
            routerLink="/" 
            class="text-white font-bold text-xl hover:opacity-80 focus-ring rounded px-2 py-1"
            aria-label="RSOC Home">
            RSOC
          </a>

          <!-- Mobile Menu Toggle -->
          <button 
            (click)="mobileMenuOpen.set(!mobileMenuOpen())"
            class="md:hidden text-white p-2 focus-ring rounded"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-label="Toggle navigation menu">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M4 6h16M4 12h16M4 18h16">
              </path>
            </svg>
          </button>

          <!-- Desktop Navigation Menu -->
          <ul 
            class="hidden md:flex gap-1 items-center"
            role="menubar">
            <li *ngFor="let item of navItems" role="none">
              <a
                [routerLink]="item.route"
                routerLinkActive="bg-gov-blue-dark"
                [routerLinkActiveOptions]="{ exact: false }"
                class="px-4 py-2 text-white text-sm font-medium hover:bg-gov-blue-dark rounded transition-colors focus-ring"
                role="menuitem">
                {{ item.label }}
              </a>
            </li>
          </ul>

          <!-- Search Icon -->
          <button 
            class="text-white p-2 hover:opacity-80 focus-ring rounded"
            aria-label="Search"
            title="Search">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path 
                stroke-linecap="round" 
                stroke-linejoin="round" 
                stroke-width="2" 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z">
              </path>
            </svg>
          </button>
        </div>

        <!-- Mobile Navigation Menu -->
        <div 
          *ngIf="mobileMenuOpen()" 
          class="md:hidden border-t border-white/20 pb-4"
          role="menu">
          <a
            *ngFor="let item of navItems"
            [routerLink]="item.route"
            (click)="mobileMenuOpen.set(false)"
            routerLinkActive="bg-gov-blue-dark"
            class="block px-4 py-2 text-white hover:bg-gov-blue-dark rounded transition-colors"
            role="menuitem">
            {{ item.label }}
          </a>
        </div>
      </div>
    </nav>
  `,
})
export class NavigationComponent {
  mobileMenuOpen = signal(false);

  navItems: NavItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Services', route: '/services' },
    { label: 'Security Providers', route: '/security-providers' },
    { label: 'Careers', route: '/careers' },
    { label: 'Trainings', route: '/trainings' },
    { label: 'Security Devices', route: '/security-devices' },
    { label: 'News', route: '/news' },
    { label: 'RFPs', route: '/rfps' },
    { label: 'Gallery', route: '/gallery' },
    { label: 'Downloads', route: '/downloads' },
    { label: 'Projects', route: '/projects' },
    { label: 'About', route: '/about' },
    { label: 'Contact', route: '/contact' },
  ];
}
