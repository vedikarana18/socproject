import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { NavigationComponent } from '../navigation/navigation.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, NavigationComponent, FooterComponent],
  template: `
    <div class="flex flex-col min-h-screen">
      <!-- Skip to main content link for accessibility -->
      <a href="#main-content" class="skip-to-main">Skip to main content</a>

      <!-- Header -->
      <app-header></app-header>

      <!-- Navigation -->
      <app-navigation></app-navigation>

      <!-- Main Content -->
      <main 
        id="main-content"
        class="flex-grow"
        role="main">
        <router-outlet></router-outlet>
      </main>

      <!-- Footer -->
      <app-footer></app-footer>
    </div>
  `,
})
export class LayoutComponent {}
