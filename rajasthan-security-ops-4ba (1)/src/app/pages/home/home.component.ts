import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { interval } from 'rxjs';
import { startWith } from 'rxjs/operators';

interface Alert {
  type: 'info' | 'warning' | 'critical';
  title: string;
  message: string;
  date: string;
}

interface NewsItem {
  title: string;
  date: string;
  excerpt: string;
}

interface Event {
  title: string;
  date: string;
  location?: string;
}

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Hero Section with Carousel -->
    <section class="bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white py-12 md:py-20">
      <div class="container-gov">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <!-- Left: Text Content -->
          <div>
            <h1 class="text-4xl md:text-5xl font-bold mb-4 leading-tight text-white">
              Rajasthan Security Operations Center
            </h1>
            <p class="text-base md:text-lg opacity-95 mb-6 leading-relaxed text-gray-100">
              24/7 Continuous Monitoring, Advanced Threat Detection, and Rapid Incident Response to safeguard your digital infrastructure.
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <button class="btn-primary bg-white text-gov-blue hover:bg-gov-light-grey">
                Report Incident
              </button>
              <button class="btn-secondary border-white text-white hover:bg-white hover:text-gov-blue">
                Learn More
              </button>
            </div>
          </div>

          <!-- Right: Advisory Carousel -->
          <div class="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-white/20">
            <h3 class="font-semibold text-lg mb-4 text-white">Official Advisory</h3>
            <div class="min-h-32 flex flex-col justify-between">
              <div class="transition-opacity duration-500">
                <p class="text-sm opacity-90 mb-2 font-semibold">
                  {{ currentAdvisory().title }}
                </p>
                <p class="text-sm opacity-80 leading-relaxed">
                  {{ currentAdvisory().message }}
                </p>
              </div>
              <div class="text-xs opacity-75 mt-4">
                {{ currentAdvisory().date }}
              </div>
            </div>
            <!-- Carousel Indicators -->
            <div class="flex gap-2 mt-6">
              <button 
                *ngFor="let item of advisories; let i = index"
                (click)="currentAdvisoryIndex.set(i)"
                [class.bg-white]="currentAdvisoryIndex() === i"
                class="h-2 rounded-full transition-all"
                [class]="currentAdvisoryIndex() === i ? 'w-8 bg-white' : 'w-2 bg-white/50'"
                [attr.aria-label]="'Advisory ' + (i + 1) + ' of ' + advisories.length"
                role="tab"
                [attr.aria-selected]="currentAdvisoryIndex() === i">
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Content Grid -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Left Column: Important Links & Messages -->
          <div class="space-y-6">
            <!-- Important Links -->
            <div class="card">
              <h2 class="text-xl font-bold text-gov-navy mb-4 flex items-center gap-2">
                <span class="text-gov-blue">🔗</span> Important Links
              </h2>
              <ul class="space-y-3">
                <li><a routerLink="/services" class="text-gov-blue font-medium hover:underline">SOC Services</a></li>
                <li><a routerLink="/security-providers" class="text-gov-blue font-medium hover:underline">Security Providers</a></li>
                <li><a routerLink="/downloads" class="text-gov-blue font-medium hover:underline">Downloads & Resources</a></li>
                <li><a href="#" class="text-gov-blue font-medium hover:underline">RFPs & Tenders</a></li>
                <li><a routerLink="/about" class="text-gov-blue font-medium hover:underline">About RSOC</a></li>
              </ul>
            </div>

            <!-- Important Messages & Alerts -->
            <div class="card">
              <h2 class="text-lg font-bold text-gov-navy mb-4 flex items-center gap-2">
                <span class="text-orange-500">⚠️</span> Important Alerts
              </h2>
              <div class="space-y-4">
                <div 
                  *ngFor="let alert of importantAlerts"
                  [class]="'p-4 rounded border-l-4 ' + getAlertClasses(alert.type)"
                  role="alert">
                  <p class="font-semibold text-sm mb-1">{{ alert.title }}</p>
                  <p class="text-sm opacity-80">{{ alert.message }}</p>
                  <p class="text-xs opacity-60 mt-2">{{ alert.date }}</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Center Column: Dashboard Preview & Key Metrics -->
          <div class="space-y-6">
            <!-- RSOC Dashboard Preview -->
            <div class="card">
              <h2 class="text-xl font-bold text-gov-navy mb-4 flex items-center gap-2">
                <span>📊</span> Dashboard Overview
              </h2>
              <div class="grid grid-cols-2 gap-4">
                <div class="bg-gov-light-grey p-4 rounded border border-gov-border text-center">
                  <div class="text-2xl font-bold text-gov-blue">&lt;5 min</div>
                  <p class="text-xs text-gov-muted mt-2">Mean Time to Detect</p>
                </div>
                <div class="bg-gov-light-grey p-4 rounded border border-gov-border text-center">
                  <div class="text-2xl font-bold text-gov-blue">24/7</div>
                  <p class="text-xs text-gov-muted mt-2">Analyst Coverage</p>
                </div>
                <div class="bg-gov-light-grey p-4 rounded border border-gov-border text-center">
                  <div class="text-2xl font-bold text-gov-blue">99.9%</div>
                  <p class="text-xs text-gov-muted mt-2">Service Availability</p>
                </div>
                <div class="bg-gov-light-grey p-4 rounded border border-gov-border text-center">
                  <div class="text-2xl font-bold text-gov-blue">Global</div>
                  <p class="text-xs text-gov-muted mt-2">Multi-Region Ops</p>
                </div>
              </div>
            </div>

            <!-- Gallery Preview -->
            <div class="card">
              <h2 class="text-lg font-bold text-gov-navy mb-4 flex items-center gap-2">
                <span>🖼️</span> Gallery
              </h2>
              <div class="grid grid-cols-3 gap-2 mb-4">
                <div
                  *ngFor="let image of galleryImages.slice(0, 3); let i = index"
                  (click)="openLightbox(i)"
                  class="relative overflow-hidden rounded cursor-pointer group h-20">
                  <img
                    [src]="image.src"
                    [alt]="image.alt"
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy">
                  <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <svg class="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"></path>
                    </svg>
                  </div>
                </div>
              </div>
              <a routerLink="/gallery" class="inline-block text-gov-blue font-semibold hover:underline text-sm w-full text-center">
                View All Images →
              </a>
            </div>

            <!-- Key Capabilities -->
            <div class="card">
              <h2 class="text-lg font-bold text-gov-navy mb-4">Core Capabilities</h2>
              <ul class="space-y-3">
                <li class="flex gap-3">
                  <span class="text-gov-blue font-bold">✓</span>
                  <span class="text-sm"><strong>SIEM & SOAR:</strong> Advanced correlation and automated response</span>
                </li>
                <li class="flex gap-3">
                  <span class="text-gov-blue font-bold">✓</span>
                  <span class="text-sm"><strong>Endpoint Security:</strong> Behavior-based detection</span>
                </li>
                <li class="flex gap-3">
                  <span class="text-gov-blue font-bold">✓</span>
                  <span class="text-sm"><strong>Threat Intelligence:</strong> Real-time threat feeds</span>
                </li>
                <li class="flex gap-3">
                  <span class="text-gov-blue font-bold">✓</span>
                  <span class="text-sm"><strong>Digital Forensics:</strong> Incident investigation</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Right Column: News, Events, Quick Links, Downloads -->
          <div class="space-y-6">
            <!-- Latest News -->
            <div class="card">
              <h2 class="text-lg font-bold text-gov-navy mb-4 flex items-center gap-2">
                <span>📰</span> Latest News
              </h2>
              <div class="space-y-4">
                <div *ngFor="let news of latestNews" class="pb-4 border-b border-gov-border last:border-0 last:pb-0">
                  <p class="text-xs text-gov-blue font-semibold mb-1">{{ news.date }}</p>
                  <p class="text-sm font-semibold text-gov-navy hover:text-gov-blue cursor-pointer">{{ news.title }}</p>
                </div>
              </div>
              <a routerLink="/news" class="inline-block mt-4 text-gov-blue font-semibold hover:underline text-sm">
                View All News →
              </a>
            </div>

            <!-- Upcoming Events -->
            <div class="card">
              <h2 class="text-lg font-bold text-gov-navy mb-4 flex items-center gap-2">
                <span>📅</span> Upcoming Events
              </h2>
              <div class="space-y-4">
                <div *ngFor="let event of upcomingEvents" class="pb-4 border-b border-gov-border last:border-0 last:pb-0">
                  <p class="text-xs text-gov-blue font-semibold mb-1">{{ event.date }}</p>
                  <p class="text-sm font-semibold text-gov-navy">{{ event.title }}</p>
                  <p *ngIf="event.location" class="text-xs text-gov-muted mt-1">📍 {{ event.location }}</p>
                </div>
              </div>
            </div>

            <!-- Quick Actions -->
            <div class="card">
              <h2 class="text-lg font-bold text-gov-navy mb-4">Quick Actions</h2>
              <div class="space-y-3">
                <button routerLink="/careers" class="w-full btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white text-sm py-2">
                  Browse Careers
                </button>
                <button routerLink="/trainings" class="w-full btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white text-sm py-2">
                  Enroll in Training
                </button>
                <button routerLink="/contact" class="w-full btn-primary bg-gov-blue text-white hover:bg-gov-navy text-sm py-2">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Overview Section -->
    <section class="section-spacing bg-gov-light-grey border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Our Services</h2>
        <p class="text-center text-gov-muted max-w-2xl mx-auto mb-10">
          Comprehensive cybersecurity solutions to detect, respond to, and prevent threats across your digital infrastructure.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="card text-center">
            <div class="text-4xl mb-4">🔍</div>
            <h3 class="font-bold text-lg text-gov-navy mb-2">Continuous Monitoring</h3>
            <p class="text-sm text-gov-muted">24/7/365 monitoring of networks, endpoints, and cloud environments for suspicious activities.</p>
          </div>

          <div class="card text-center">
            <div class="text-4xl mb-4">⚡</div>
            <h3 class="font-bold text-lg text-gov-navy mb-2">Rapid Response</h3>
            <p class="text-sm text-gov-muted">Swift incident detection, analysis, and containment to minimize business impact.</p>
          </div>

          <div class="card text-center">
            <div class="text-4xl mb-4">🎯</div>
            <h3 class="font-bold text-lg text-gov-navy mb-2">Threat Intelligence</h3>
            <p class="text-sm text-gov-muted">Proactive identification of emerging threats using global feeds and advanced analytics.</p>
          </div>
        </div>

        <div class="text-center mt-10">
          <a routerLink="/services" class="btn-primary">
            Explore All Services
          </a>
        </div>
      </div>
    </section>

    <!-- Lightbox Modal -->
    <div
      *ngIf="lightboxOpen()"
      class="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 opacity-100 transition-opacity duration-300"
      (click)="closeLightbox()">
      <div class="relative max-w-4xl w-full" (click)="$event.stopPropagation()">
        <!-- Close Button -->
        <button
          (click)="closeLightbox()"
          class="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors focus-ring rounded"
          aria-label="Close lightbox">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>

        <!-- Image -->
        <img
          *ngIf="currentLightboxImage()"
          [src]="currentLightboxImage()!.src"
          [alt]="currentLightboxImage()!.alt"
          class="w-full h-auto rounded-lg shadow-2xl">

        <!-- Image Info -->
        <div class="mt-4 text-white text-center">
          <h3 class="text-xl font-semibold">{{ currentLightboxImage().title }}</h3>
          <p class="text-gray-300 text-sm mt-2">{{ lightboxIndex() + 1 }} / {{ galleryImages.length }}</p>
        </div>

        <!-- Navigation Arrows -->
        <button
          (click)="previousImage()"
          class="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 text-white hover:text-gray-300 transition-colors focus-ring rounded p-2"
          aria-label="Previous image">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
          </svg>
        </button>
        <button
          (click)="nextImage()"
          class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 text-white hover:text-gray-300 transition-colors focus-ring rounded p-2"
          aria-label="Next image">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
          </svg>
        </button>
      </div>
    </div>
  `,
})
export class HomeComponent {
  currentAdvisoryIndex = signal(0);
  lightboxOpen = signal(false);
  lightboxIndex = signal(0);

  advisories = [
    {
      title: 'Critical Infrastructure Protection Alert',
      message: 'New threat intelligence available. All agencies have been notified. Review security measures immediately.',
      date: 'Feb 15, 2026',
    },
    {
      title: 'Quarterly Security Audit Scheduled',
      message: 'Vulnerability assessment activities begin next month. Plan accordingly and schedule your system audits.',
      date: 'Feb 12, 2026',
    },
    {
      title: 'Compliance Update Required',
      message: 'Updated security policies are now in effect. All systems must comply within 30 days.',
      date: 'Feb 10, 2026',
    },
  ];

  importantAlerts: Alert[] = [
    {
      type: 'critical',
      title: 'Zero-Day Vulnerability Alert',
      message: 'Immediate action required for systems running legacy protocols.',
      date: 'Feb 14, 2026',
    },
    {
      type: 'warning',
      title: 'Phishing Campaign Detected',
      message: 'Suspicious emails detected. Do not click links. Report to RSOC immediately.',
      date: 'Feb 12, 2026',
    },
  ];

  latestNews: NewsItem[] = [
    {
      title: 'Global Ransomware Surge Contained',
      date: 'Feb 14, 2026',
      excerpt: 'Multi-region SOC coordination prevents major disruptions.',
    },
    {
      title: 'AI-Powered Threat Hunting Deployed',
      date: 'Feb 10, 2026',
      excerpt: 'Advanced ML analytics now monitor billions of events daily.',
    },
    {
      title: 'Cloud Security Operations Expanded',
      date: 'Feb 8, 2026',
      excerpt: 'New monitoring capabilities for AWS, Azure, and GCP.',
    },
  ];

  upcomingEvents: Event[] = [
    {
      title: 'Cyber Threat Landscape Briefing',
      date: 'Feb 20, 2026',
      location: 'Virtual',
    },
    {
      title: 'SOC Collaboration Summit',
      date: 'Mar 5, 2026',
      location: 'Jaipur',
    },
    {
      title: 'Incident Response Workshop',
      date: 'Mar 12, 2026',
      location: 'Virtual',
    },
  ];

  galleryImages: GalleryImage[] = [
    {
      src: 'https://images.unsplash.com/photo-1550439062-609e7e7dfa6a?w=500&h=400&fit=crop',
      alt: 'SOC Control Room',
      title: 'SOC Control Room',
    },
    {
      src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&h=400&fit=crop',
      alt: 'Server Infrastructure',
      title: 'Server Infrastructure',
    },
    {
      src: 'https://images.unsplash.com/photo-1516321318423-f06f70504d4a?w=500&h=400&fit=crop',
      alt: 'Network Monitoring',
      title: 'Network Monitoring',
    },
    {
      src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop',
      alt: 'Cybersecurity Team',
      title: 'Cybersecurity Team',
    },
    {
      src: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=500&h=400&fit=crop',
      alt: 'Data Center',
      title: 'Data Center',
    },
    {
      src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=400&fit=crop',
      alt: 'Security Analysis',
      title: 'Security Analysis',
    },
    {
      src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=400&fit=crop',
      alt: 'Incident Response',
      title: 'Incident Response',
    },
    {
      src: 'https://images.unsplash.com/photo-1537694712682-547f4a00a202?w=500&h=400&fit=crop',
      alt: 'Tech Operations',
      title: 'Tech Operations',
    },
  ];

  constructor() {
    // Auto-rotate carousel every 5 seconds
    interval(5000)
      .pipe(startWith(0))
      .subscribe(() => {
        const nextIndex = (this.currentAdvisoryIndex() + 1) % this.advisories.length;
        this.currentAdvisoryIndex.set(nextIndex);
      });
  }

  currentAdvisory() {
    return this.advisories[this.currentAdvisoryIndex()];
  }

  getAlertClasses(type: string): string {
    const classes = {
      critical: 'bg-red-50 border-red-500 text-red-900',
      warning: 'bg-orange-50 border-orange-500 text-orange-900',
      info: 'bg-blue-50 border-blue-500 text-blue-900',
    };
    return classes[type as keyof typeof classes] || classes['info'];
  }

  openLightbox(index: number): void {
    this.lightboxIndex.set(index);
    this.lightboxOpen.set(true);
    document.body.style.overflow = 'hidden';
  }

  closeLightbox(): void {
    this.lightboxOpen.set(false);
    document.body.style.overflow = 'auto';
  }

  currentLightboxImage() {
    return this.galleryImages[this.lightboxIndex()];
  }

  nextImage(): void {
    const nextIndex = (this.lightboxIndex() + 1) % this.galleryImages.length;
    this.lightboxIndex.set(nextIndex);
  }

  previousImage(): void {
    const prevIndex = (this.lightboxIndex() - 1 + this.galleryImages.length) % this.galleryImages.length;
    this.lightboxIndex.set(prevIndex);
  }
}
