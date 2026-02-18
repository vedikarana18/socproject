import { Component, signal, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-placeholder',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="min-h-[60vh] section-spacing bg-gov-light-grey">
      <div class="container-gov text-center">
        <div class="bg-white rounded-lg shadow p-12 max-w-2xl mx-auto">
          <div class="text-6xl mb-4">🚧</div>
          <h1 class="text-3xl font-bold text-gov-navy mb-4">{{ pageTitle() }}</h1>
          <p class="text-gov-muted mb-6 leading-relaxed">
            This page is currently under development. We're working on bringing you comprehensive
            content about {{ pageDescription() }}. Please check back soon!
          </p>
          <p class="text-gov-muted text-sm mb-8">
            In the meantime, explore other sections of the RSOC portal to learn more about our services.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a routerLink="/" class="btn-primary">
              ← Back to Home
            </a>
            <a routerLink="/contact" class="btn-secondary border-gov-blue text-gov-blue">
              Contact Us for More Info
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class PlaceholderComponent {
  private route = inject(ActivatedRoute);

  pageTitle = signal('Page Under Development');
  pageDescription = signal('this section');

  constructor() {
    this.route.data.subscribe((data) => {
      if (data['pageTitle']) {
        this.pageTitle.set(data['pageTitle']);
      }
      if (data['pageDescription']) {
        this.pageDescription.set(data['pageDescription']);
      }
    });
  }
}
