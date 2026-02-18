import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface RFP {
  title: string;
  issuedDate: string;
  deadline: string;
  status: 'Open' | 'Closed' | 'Upcoming';
  description: string;
  budget?: string;
}

@Component({
  selector: 'app-rfps',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Page Header -->
    <section class="bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white py-12 md:py-16">
      <div class="container-gov">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 text-white">Request for Proposals (RFPs)</h1>
        <p class="text-base md:text-lg opacity-95 max-w-2xl text-gray-100">
          Explore current and upcoming RFP opportunities for security solutions and services 
          to enhance the Rajasthan SOC capabilities.
        </p>
      </div>
    </section>

    <!-- Active RFPs -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-12 text-center">Current RFP Opportunities</h2>

        <div class="space-y-6">
          <div *ngFor="let rfp of activeRFPs" class="card">
            <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
              <div class="flex-grow">
                <div class="flex items-center gap-3 mb-2">
                  <h3 class="text-xl md:text-2xl font-bold text-gov-navy">{{ rfp.title }}</h3>
                  <span 
                    [class]="'px-3 py-1 rounded-full text-xs font-semibold ' + getStatusClass(rfp.status)">
                    {{ rfp.status }}
                  </span>
                </div>
                <p class="text-gov-muted text-sm mb-3">{{ rfp.description }}</p>
              </div>
            </div>

            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gov-light-grey rounded">
              <div>
                <p class="text-xs text-gov-muted font-semibold mb-1">ISSUED</p>
                <p class="text-sm font-semibold text-gov-text">{{ rfp.issuedDate }}</p>
              </div>
              <div>
                <p class="text-xs text-gov-muted font-semibold mb-1">DEADLINE</p>
                <p class="text-sm font-semibold text-gov-text">{{ rfp.deadline }}</p>
              </div>
              <div *ngIf="rfp.budget">
                <p class="text-xs text-gov-muted font-semibold mb-1">BUDGET</p>
                <p class="text-sm font-semibold text-gov-blue">{{ rfp.budget }}</p>
              </div>
              <div class="flex justify-end">
                <button class="btn-primary bg-gov-blue text-white hover:bg-gov-blue-dark text-sm">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- No Active RFPs Message -->
        <div *ngIf="activeRFPs.length === 0" class="card text-center py-12">
          <div class="text-4xl mb-4">📋</div>
          <p class="text-gov-muted text-lg">No active RFPs at this time.</p>
          <p class="text-gov-muted text-sm mt-2">Please check back regularly for upcoming opportunities.</p>
        </div>
      </div>
    </section>

    <!-- Upcoming RFPs -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-12 text-center">Upcoming RFPs</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div *ngFor="let rfp of upcomingRFPs" class="card">
            <div class="mb-4">
              <h3 class="text-lg font-bold text-gov-navy mb-2">{{ rfp.title }}</h3>
              <p class="text-gov-muted text-sm">{{ rfp.description }}</p>
            </div>

            <div class="bg-blue-50 border-l-4 border-gov-blue p-4 rounded mb-4">
              <p class="text-xs text-gov-muted font-semibold mb-1">EXPECTED ISSUE DATE</p>
              <p class="text-sm font-semibold text-gov-blue">{{ rfp.issuedDate }}</p>
            </div>

            <button class="w-full btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white text-sm">
              Set Reminder
            </button>
          </div>
        </div>

        <div *ngIf="upcomingRFPs.length === 0" class="card text-center py-12">
          <div class="text-4xl mb-4">🔮</div>
          <p class="text-gov-muted text-lg">No upcoming RFPs scheduled.</p>
        </div>
      </div>
    </section>

    <!-- RFP Information Section -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-12 text-center">RFP Process & Guidelines</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="card">
            <div class="text-4xl mb-4">📝</div>
            <h3 class="font-bold text-gov-navy mb-3">RFP Documents</h3>
            <p class="text-sm text-gov-muted mb-4">
              Complete RFP documentation including scope, requirements, evaluation criteria, and submission guidelines.
            </p>
            <button class="btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white text-sm w-full">
              Download Documents
            </button>
          </div>

          <div class="card">
            <div class="text-4xl mb-4">❓</div>
            <h3 class="font-bold text-gov-navy mb-3">Clarifications & Q&A</h3>
            <p class="text-sm text-gov-muted mb-4">
              Bidders can submit questions during the clarification period. Responses are published regularly.
            </p>
            <button class="btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white text-sm w-full">
              Submit Questions
            </button>
          </div>

          <div class="card">
            <div class="text-4xl mb-4">📧</div>
            <h3 class="font-bold text-gov-navy mb-3">Submission Details</h3>
            <p class="text-sm text-gov-muted mb-4">
              Guidelines for proposal submission, format requirements, and submission channels.
            </p>
            <button class="btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white text-sm w-full">
              View Guidelines
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Information -->
    <section class="section-spacing bg-gov-blue text-white">
      <div class="container-gov text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white">RFP Inquiries</h2>
        <p class="text-lg opacity-90 mb-8 max-w-2xl mx-auto text-gray-100">
          For questions or clarifications regarding any RFP, please contact our procurement team.
        </p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
            <p class="text-sm opacity-80 mb-2">Email</p>
            <p class="text-lg font-semibold">
              <a href="mailto:rfp@rajasthan.gov.in" class="hover:opacity-80">rfp@rajasthan.gov.in</a>
            </p>
          </div>
          <div class="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
            <p class="text-sm opacity-80 mb-2">Phone</p>
            <p class="text-lg font-semibold">
              <a href="tel:+919571689705" class="hover:opacity-80">+91 9571 689 705</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class RFPsComponent {
  activeRFPs: RFP[] = [
    {
      title: 'RFP for Upgradation of Security Operation Center',
      issuedDate: 'Dec 03, 2024',
      deadline: 'Feb 18, 2026',
      status: 'Open',
      description: 'Upgradation of existing SOC infrastructure with advanced SIEM, SOAR, and threat intelligence platforms.',
      budget: '₹50 - 100 Cr',
    },
    {
      title: 'RFP for Privileged Identity/Access Management (PIM/PAM)',
      issuedDate: 'Sep 16, 2025',
      deadline: 'Dec 23, 2025',
      status: 'Open',
      description: 'Implementation of comprehensive PIM/PAM solutions for secure privileged account management across government infrastructure.',
      budget: '₹10 - 20 Cr',
    },
    {
      title: 'RFP for Endpoint Detection and Response (EDR) Solution',
      issuedDate: 'Feb 02, 2026',
      deadline: 'Feb 27, 2026',
      status: 'Open',
      description: 'Procurement of rate contract for advanced EDR solutions to monitor and protect all endpoints across the network.',
      budget: '₹5 - 10 Cr',
    },
  ];

  upcomingRFPs: RFP[] = [
    {
      title: 'Cloud Security Platform for Multi-Cloud Environment',
      issuedDate: 'Mar 15, 2026',
      deadline: '',
      status: 'Upcoming',
      description: 'Comprehensive cloud security solution for AWS, Azure, and GCP environments.',
    },
    {
      title: 'Cyber Range and Red Team Infrastructure',
      issuedDate: 'Apr 2026',
      deadline: '',
      status: 'Upcoming',
      description: 'Development of advanced cyber range for training and red team exercises.',
    },
  ];

  getStatusClass(status: string): string {
    const classes = {
      'Open': 'bg-green-100 text-green-800',
      'Closed': 'bg-red-100 text-red-800',
      'Upcoming': 'bg-blue-100 text-gov-blue',
    };
    return classes[status as keyof typeof classes] || classes['Upcoming'];
  }
}
