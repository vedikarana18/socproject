import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  description?: string;
}

interface GalleryCategory {
  name: string;
  description: string;
  images: GalleryImage[];
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Page Header -->
    <section class="bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white py-12 md:py-16">
      <div class="container-gov">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 text-white">RSOC Gallery</h1>
        <p class="text-base md:text-lg opacity-95 max-w-2xl text-gray-100">
          Visual highlights from RSOC operations, infrastructure, events, and team activities.
        </p>
      </div>
    </section>

    <!-- Category Filter -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <div class="flex flex-wrap justify-center gap-3 mb-12">
          <button 
            (click)="selectedCategory.set('all')"
            [class.ring-2]="selectedCategory() === 'all'"
            [class.ring-gov-blue]="selectedCategory() === 'all'"
            class="px-6 py-2 rounded-full font-semibold transition-all"
            [class]="selectedCategory() === 'all' 
              ? 'bg-gov-blue text-white' 
              : 'bg-white text-gov-navy border-2 border-gov-blue hover:bg-gov-light-grey'">
            All Images
          </button>
          <button 
            *ngFor="let category of galleryCategories"
            (click)="selectedCategory.set(category.name)"
            [class.ring-2]="selectedCategory() === category.name"
            [class.ring-gov-blue]="selectedCategory() === category.name"
            class="px-6 py-2 rounded-full font-semibold transition-all"
            [class]="selectedCategory() === category.name 
              ? 'bg-gov-blue text-white' 
              : 'bg-white text-gov-navy border-2 border-gov-blue hover:bg-gov-light-grey'">
            {{ category.name }}
          </button>
        </div>
      </div>
    </section>

    <!-- Gallery Grid -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <!-- All Images View -->
        <div *ngIf="selectedCategory() === 'all'">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let category of galleryCategories" class="space-y-4">
              <h3 class="text-lg font-bold text-gov-navy">{{ category.name }}</h3>
              <div *ngFor="let image of category.images" class="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all">
                <img 
                  [src]="image.src" 
                  [alt]="image.alt"
                  class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy">
                <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <h4 class="text-white font-semibold">{{ image.title }}</h4>
                  <p *ngIf="image.description" class="text-gray-200 text-sm">{{ image.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Category-Specific View -->
        <div *ngIf="selectedCategory() !== 'all'">
          <h2 class="text-3xl font-bold text-gov-navy mb-8">{{ getSelectedCategoryTitle() }}</h2>
          <p class="text-gov-muted mb-8">{{ getSelectedCategoryDescription() }}</p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div *ngFor="let image of getSelectedCategoryImages()" class="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-all">
              <img 
                [src]="image.src" 
                [alt]="image.alt"
                class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy">
              <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h4 class="text-white font-semibold">{{ image.title }}</h4>
                <p *ngIf="image.description" class="text-gray-200 text-sm">{{ image.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Back to Home CTA -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov text-center">
        <p class="text-gov-muted mb-6">Explore more about RSOC operations and infrastructure</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/" class="btn-primary bg-gov-blue text-white hover:bg-gov-blue-dark">
            ← Back to Home
          </a>
          <a routerLink="/security-devices" class="btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white">
            View Security Devices
          </a>
        </div>
      </div>
    </section>
  `,
})
export class GalleryComponent {
  selectedCategory = signal('all');

  galleryCategories: GalleryCategory[] = [
    {
      name: 'Infrastructure',
      description: 'SOC infrastructure, data centers, and equipment',
      images: [
        {
          src: 'https://images.unsplash.com/photo-1550439062-609e7e7dfa6a?w=600&h=400&fit=crop',
          alt: 'SOC Control Room',
          title: 'SOC Control Room',
          description: 'State-of-the-art monitoring and control center',
        },
        {
          src: 'https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=600&h=400&fit=crop',
          alt: 'Data Center',
          title: 'Data Center Infrastructure',
          description: 'Bhamashah State Data Center facility',
        },
        {
          src: 'https://images.unsplash.com/photo-1637860259156-4a5a1503612e?w=600&h=400&fit=crop',
          alt: 'Server Racks',
          title: 'Server Infrastructure',
          description: 'Advanced server and storage systems',
        },
      ],
    },
    {
      name: 'Operations',
      description: 'Daily SOC operations and monitoring activities',
      images: [
        {
          src: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop',
          alt: 'Network Operations',
          title: 'Network Monitoring',
          description: 'Real-time network traffic analysis',
        },
        {
          src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
          alt: 'Security Analysis',
          title: 'Threat Analysis',
          description: 'Advanced threat detection and analysis',
        },
        {
          src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
          alt: 'Incident Response',
          title: 'Incident Response',
          description: 'Rapid incident response operations',
        },
      ],
    },
    {
      name: 'Team',
      description: 'RSOC team members and collaborative activities',
      images: [
        {
          src: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
          alt: 'Security Team',
          title: 'Security Team',
          description: 'Expert cybersecurity professionals',
        },
        {
          src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
          alt: 'Team Meeting',
          title: 'Team Collaboration',
          description: 'Cross-functional team meetings',
        },
        {
          src: 'https://images.unsplash.com/photo-1537694712682-547f4a00a202?w=600&h=400&fit=crop',
          alt: 'Training Session',
          title: 'Training & Development',
          description: 'Continuous skill development programs',
        },
      ],
    },
    {
      name: 'Events',
      description: 'RSOC events, conferences, and workshops',
      images: [
        {
          src: 'https://images.unsplash.com/photo-1516321318423-f06f70504d4a?w=600&h=400&fit=crop',
          alt: 'Conference',
          title: 'Cyber Summit 2026',
          description: 'Annual cybersecurity conference',
        },
        {
          src: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
          alt: 'Workshop',
          title: 'Training Workshop',
          description: 'Technical training sessions',
        },
        {
          src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
          alt: 'Seminar',
          title: 'Industry Seminar',
          description: 'Knowledge sharing and best practices',
        },
      ],
    },
  ];

  getSelectedCategoryTitle(): string {
    const category = this.galleryCategories.find(
      (c) => c.name === this.selectedCategory()
    );
    return category?.name || '';
  }

  getSelectedCategoryDescription(): string {
    const category = this.galleryCategories.find(
      (c) => c.name === this.selectedCategory()
    );
    return category?.description || '';
  }

  getSelectedCategoryImages(): GalleryImage[] {
    const category = this.galleryCategories.find(
      (c) => c.name === this.selectedCategory()
    );
    return category?.images || [];
  }
}
