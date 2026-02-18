import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Service {
  title: string;
  description: string;
  icon: string;
  details: string[];
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Page Header -->
    <section class="bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white py-12 md:py-16">
      <div class="container-gov">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 text-white">RSOC Services</h1>
        <p class="text-base md:text-lg opacity-95 max-w-2xl text-gray-100">
          Comprehensive cybersecurity services designed to detect, respond to, and prevent threats
          across your digital infrastructure.
        </p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-12 text-center">Core SOC Services</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div *ngFor="let service of services" class="card">
            <div class="text-4xl mb-4">{{ service.icon }}</div>
            <h3 class="text-xl font-bold text-gov-navy mb-3">{{ service.title }}</h3>
            <p class="text-gov-muted mb-4">{{ service.description }}</p>
            <ul class="space-y-2">
              <li *ngFor="let detail of service.details" class="flex gap-2 text-sm">
                <span class="text-gov-blue font-bold">•</span>
                <span>{{ detail }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Service Tiers -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Service Delivery Models</h2>
        <p class="text-center text-gov-muted max-w-2xl mx-auto mb-12">
          Choose from our flexible service delivery options designed to meet your organization's needs.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Tier 1 -->
          <div class="card border-2 border-gov-border hover:border-gov-blue">
            <h3 class="text-xl font-bold text-gov-navy mb-4">Essential Monitoring</h3>
            <p class="text-gov-muted text-sm mb-6">
              Basic threat detection and monitoring for small to medium organizations.
            </p>
            <div class="space-y-3 mb-8">
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">24/7 Log Monitoring</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Alert Triage</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Monthly Reports</span>
              </div>
            </div>
            <button class="w-full btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white">
              Learn More
            </button>
          </div>

          <!-- Tier 2 -->
          <div class="card border-2 border-gov-blue ring-2 ring-gov-blue/20">
            <div class="bg-gov-blue text-white px-4 py-2 rounded -mx-6 -mt-6 mb-4">
              <span class="font-semibold text-sm">RECOMMENDED</span>
            </div>
            <h3 class="text-xl font-bold text-gov-navy mb-4">Advanced Detection</h3>
            <p class="text-gov-muted text-sm mb-6">
              Comprehensive threat detection and incident response for enterprises.
            </p>
            <div class="space-y-3 mb-8">
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Everything in Essential</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">SIEM Management</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Incident Response</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Weekly Reports</span>
              </div>
            </div>
            <button class="w-full btn-primary bg-gov-blue text-white hover:bg-gov-navy">
              Get Started
            </button>
          </div>

          <!-- Tier 3 -->
          <div class="card border-2 border-gov-border hover:border-gov-blue">
            <h3 class="text-xl font-bold text-gov-navy mb-4">Managed Security</h3>
            <p class="text-gov-muted text-sm mb-6">
              Full-spectrum managed security services with expert threat hunting.
            </p>
            <div class="space-y-3 mb-8">
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Everything in Advanced</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Threat Hunting</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Forensics & Analysis</span>
              </div>
              <div class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span class="text-sm">Continuous Improvement</span>
              </div>
            </div>
            <button class="w-full btn-secondary border-gov-blue text-gov-blue hover:bg-gov-blue hover:text-white">
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-spacing bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white">
      <div class="container-gov text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white">Ready to Protect Your Infrastructure?</h2>
        <p class="text-lg opacity-90 mb-8 max-w-2xl mx-auto text-gray-100">
          Contact our team to discuss which service model best fits your organization's security needs.
        </p>
        <a routerLink="/contact" class="inline-block btn-primary bg-white text-gov-blue hover:bg-gov-light-grey">
          Contact Our Team
        </a>
      </div>
    </section>
  `,
})
export class ServicesComponent {
  services: Service[] = [
    {
      title: '24/7 Continuous Monitoring',
      description: 'Round-the-clock surveillance of your digital infrastructure',
      icon: '🔍',
      details: [
        'Network traffic analysis',
        'Endpoint behavior monitoring',
        'Cloud environment tracking',
        'Application activity logging',
      ],
    },
    {
      title: 'Incident Detection & Response',
      description: 'Rapid analysis and containment of security incidents',
      icon: '⚡',
      details: [
        'Real-time alert analysis',
        'Threat validation',
        'Incident containment',
        'Forensic investigation',
      ],
    },
    {
      title: 'Threat Intelligence',
      description: 'Proactive identification of emerging threats',
      icon: '🎯',
      details: [
        'Global threat feeds',
        'Adversary tracking',
        'Vulnerability intelligence',
        'Attack pattern analysis',
      ],
    },
    {
      title: 'Log Management & SIEM',
      description: 'Centralized log collection and correlation',
      icon: '📊',
      details: [
        'Log aggregation',
        'Event correlation',
        'Compliance reporting',
        'Performance optimization',
      ],
    },
    {
      title: 'Endpoint Detection & Response',
      description: 'Continuous endpoint monitoring and threat detection',
      icon: '💻',
      details: [
        'Malware detection',
        'Behavior analysis',
        'Memory scanning',
        'Automated response',
      ],
    },
    {
      title: 'Digital Forensics',
      description: 'Deep investigation of security incidents',
      icon: '🔬',
      details: [
        'Malware analysis',
        'Evidence collection',
        'Timeline reconstruction',
        'Root cause analysis',
      ],
    },
    {
      title: 'Vulnerability Management',
      description: 'Continuous scanning and remediation guidance',
      icon: '🛡️',
      details: [
        'Asset discovery',
        'Vulnerability scanning',
        'Risk assessment',
        'Remediation tracking',
      ],
    },
    {
      title: 'Security Awareness Training',
      description: 'Employee training programs for security best practices',
      icon: '📚',
      details: [
        'Phishing awareness',
        'Security policies',
        'Incident reporting',
        'Compliance training',
      ],
    },
  ];
}
