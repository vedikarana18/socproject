import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  description: string;
  icon: string;
  details: string[];
  status: 'Active' | 'Completed' | 'Planning';
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Page Header -->
    <section class="bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white py-12 md:py-16">
      <div class="container-gov">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 text-white">Projects Undertaken</h1>
        <p class="text-base md:text-lg opacity-95 max-w-2xl text-gray-100">
          Key cybersecurity and infrastructure protection initiatives undertaken by the 
          Rajasthan Security Operations Center to safeguard state digital assets.
        </p>
      </div>
    </section>

    <!-- Projects Grid -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Major RSOC Initiatives</h2>
        <p class="text-center text-gov-muted max-w-3xl mx-auto mb-12">
          These flagship projects represent our commitment to advancing cybersecurity posture across Rajasthan's digital infrastructure.
        </p>

        <div class="space-y-6">
          <div *ngFor="let project of projects" class="card hover:border-gov-blue">
            <div class="flex items-start gap-4 mb-4">
              <div class="text-5xl flex-shrink-0">{{ project.icon }}</div>
              <div class="flex-grow">
                <div class="flex items-center gap-3 mb-2">
                  <h3 class="text-2xl font-bold text-gov-navy">{{ project.title }}</h3>
                  <span 
                    [class]="'px-3 py-1 rounded-full text-xs font-semibold ' + getStatusClass(project.status)">
                    {{ project.status }}
                  </span>
                </div>
                <p class="text-gov-muted text-base mb-4">{{ project.description }}</p>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div *ngFor="let detail of project.details" class="flex gap-2">
                    <span class="text-gov-blue font-bold text-lg flex-shrink-0">→</span>
                    <span class="text-sm text-gov-text">{{ detail }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Project Categories -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-12 text-center">Project Categories</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Monitoring & Detection -->
          <div class="card">
            <div class="text-5xl mb-4">📊</div>
            <h3 class="text-lg font-bold text-gov-navy mb-3">Monitoring & Detection</h3>
            <p class="text-sm text-gov-muted mb-4">
              Projects focused on continuous monitoring, threat detection, and early warning systems.
            </p>
            <ul class="space-y-2 text-sm">
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>SOC Infrastructure</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>SIEM Deployment</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>Threat Intelligence</span>
              </li>
            </ul>
          </div>

          <!-- Response & Recovery -->
          <div class="card">
            <div class="text-5xl mb-4">⚡</div>
            <h3 class="text-lg font-bold text-gov-navy mb-3">Response & Recovery</h3>
            <p class="text-sm text-gov-muted mb-4">
              Projects dedicated to incident response, crisis management, and business continuity.
            </p>
            <ul class="space-y-2 text-sm">
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>Incident Response</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>Crisis Management</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>Digital Forensics</span>
              </li>
            </ul>
          </div>

          <!-- Governance & Compliance -->
          <div class="card">
            <div class="text-5xl mb-4">📋</div>
            <h3 class="text-lg font-bold text-gov-navy mb-3">Governance & Compliance</h3>
            <p class="text-sm text-gov-muted mb-4">
              Projects ensuring security policies, compliance, and governance frameworks are maintained.
            </p>
            <ul class="space-y-2 text-sm">
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>Policy Development</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>Compliance Audit</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">•</span>
                <span>Risk Management</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Project Timeline -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Implementation Timeline</h2>
        
        <div class="max-w-4xl mx-auto">
          <div class="relative">
            <!-- Timeline line -->
            <div class="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gov-blue/30"></div>

            <!-- Timeline items -->
            <div class="space-y-12">
              <div *ngFor="let phase of timeline; let i = index" [class.text-right]="i % 2 === 0" class="relative">
                <!-- Timeline dot -->
                <div class="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-0 w-6 h-6 bg-gov-blue rounded-full border-4 border-gov-light-grey"></div>

                <!-- Content -->
                <div [class.ml-auto]="i % 2 === 0" [class.mr-auto]="i % 2 !== 0" class="w-5/12 bg-white p-6 rounded-lg shadow">
                  <p class="text-gov-blue font-bold mb-1">{{ phase.year }}</p>
                  <h4 class="font-bold text-gov-navy mb-2">{{ phase.phase }}</h4>
                  <p class="text-sm text-gov-muted">{{ phase.description }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Benefits & Impact -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-12 text-center">Benefits & Impact</h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="flex gap-4">
            <div class="text-5xl flex-shrink-0">🛡️</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2 text-lg">Enhanced Protection</h3>
              <p class="text-gov-muted">
                Comprehensive security measures protecting critical infrastructure and sensitive data 
                from sophisticated cyber threats.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-5xl flex-shrink-0">⚡</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2 text-lg">Rapid Response</h3>
              <p class="text-gov-muted">
                Automated and coordinated incident response capabilities enabling quick threat containment 
                and recovery.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-5xl flex-shrink-0">📊</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2 text-lg">Visibility & Intelligence</h3>
              <p class="text-gov-muted">
                Real-time monitoring and threat intelligence providing actionable insights for decision-making 
                and strategic planning.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-5xl flex-shrink-0">✓</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2 text-lg">Compliance & Governance</h3>
              <p class="text-gov-muted">
                Ensures adherence to national cybersecurity guidelines and maintains accountability 
                in security operations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      title: 'Security Operation Center (SOC)',
      description: '24×7 centralized monitoring, detection, and response for government networks and critical digital infrastructure.',
      icon: '🎯',
      status: 'Active',
      details: [
        'Round-the-clock threat monitoring',
        'Real-time alert correlation',
        'Automated incident response',
        'Multi-source data aggregation',
      ],
    },
    {
      title: 'Center of Excellence for Cyber Security (Cyber Range & Red Team)',
      description: 'Advanced cyber range for simulations, red teaming, skill development, and strengthening defensive capabilities.',
      icon: '🎓',
      status: 'Active',
      details: [
        'Cyber range infrastructure',
        'Red team operations',
        'Security training programs',
        'Skill development initiatives',
      ],
    },
    {
      title: 'Security Policy Related to SDC & Web Policies',
      description: 'Formulation and enforcement of security standards, governance frameworks, and policies for State Data Center and web assets.',
      icon: '📋',
      status: 'Completed',
      details: [
        'Security policy development',
        'Standards formulation',
        'Governance frameworks',
        'Compliance monitoring',
      ],
    },
    {
      title: 'C_SIRT (Cyber Security Incident Response Team)',
      description: 'Dedicated incident response unit for rapid containment, investigation, and recovery from cybersecurity incidents.',
      icon: '🚨',
      status: 'Active',
      details: [
        'Incident response protocols',
        'Containment procedures',
        'Forensic investigation',
        'Recovery operations',
      ],
    },
    {
      title: 'Compliance with Security Procedures of Govt. of India',
      description: 'Ensuring adherence to national cybersecurity guidelines, audits, and regulatory compliance requirements.',
      icon: '✓',
      status: 'Active',
      details: [
        'National guideline compliance',
        'Regular security audits',
        'Regulatory requirements',
        'Compliance reporting',
      ],
    },
    {
      title: 'Cyber Crises Management Plan',
      description: 'Structured crisis management framework to handle large-scale cyber emergencies and ensure service continuity.',
      icon: '⚠️',
      status: 'Completed',
      details: [
        'Crisis response procedures',
        'Emergency protocols',
        'Business continuity planning',
        'Stakeholder communication',
      ],
    },
    {
      title: 'Honeypot Deployment',
      description: 'Deployment of deception systems to detect, analyze, and study attacker behavior and emerging threats.',
      icon: '🍯',
      status: 'Active',
      details: [
        'Honeypot infrastructure',
        'Attacker behavior analysis',
        'Threat pattern identification',
        'Deception mechanisms',
      ],
    },
    {
      title: 'Vulnerability Assessment and Penetration Testing (VAPT)',
      description: 'Periodic security testing of applications and infrastructure to identify vulnerabilities and strengthen defenses.',
      icon: '🔍',
      status: 'Active',
      details: [
        'Regular vulnerability scans',
        'Penetration testing',
        'Risk assessment',
        'Remediation tracking',
      ],
    },
  ];

  timeline = [
    {
      year: '2023',
      phase: 'Phase 1: Foundation',
      description: 'Establishment of SOC infrastructure and initial SIEM deployment.',
    },
    {
      year: '2024',
      phase: 'Phase 2: Enhancement',
      description: 'Integration of EDR, threat intelligence platforms, and SOAR solutions.',
    },
    {
      year: '2025',
      phase: 'Phase 3: Optimization',
      description: 'Advanced automation, AI/ML integration, and Center of Excellence development.',
    },
    {
      year: '2026',
      phase: 'Phase 4: Expansion',
      description: 'Cloud security, expanded coverage, and continuous improvement initiatives.',
    },
  ];

  getStatusClass(status: string): string {
    const classes = {
      'Active': 'bg-green-100 text-green-800',
      'Completed': 'bg-blue-100 text-gov-blue',
      'Planning': 'bg-yellow-100 text-yellow-800',
    };
    return classes[status as keyof typeof classes] || classes['Planning'];
  }
}
