import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SecurityDevice {
  number: number;
  title: string;
  description: string;
  icon: string;
  capabilities: string[];
}

@Component({
  selector: 'app-security-devices',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Page Header -->
    <section class="bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white py-12 md:py-16">
      <div class="container-gov">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 text-white">Security Devices & Infrastructure</h1>
        <p class="text-base md:text-lg opacity-95 max-w-2xl text-gray-100">
          Advanced security devices and tools deployed across the Bhamashah State Data Center to provide comprehensive threat detection and response capabilities.
        </p>
      </div>
    </section>

    <!-- Devices Grid -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Deployed Security Solutions</h2>
        <p class="text-center text-gov-muted max-w-3xl mx-auto mb-12">
          Our state-of-the-art infrastructure includes industry-leading security platforms working in concert 
          to provide 24/7 monitoring and rapid incident response.
        </p>

        <div class="space-y-6">
          <div *ngFor="let device of securityDevices" class="card hover:border-gov-blue">
            <div class="flex gap-4">
              <div class="text-5xl flex-shrink-0">{{ device.icon }}</div>
              <div class="flex-grow">
                <h3 class="text-2xl font-bold text-gov-navy mb-3">
                  <span class="text-gov-blue font-bold">{{ device.number }}.</span> {{ device.title }}
                </h3>
                <p class="text-gov-muted mb-4 text-base">{{ device.description }}</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div *ngFor="let capability of device.capabilities" class="flex gap-2">
                    <span class="text-gov-blue font-bold text-lg flex-shrink-0">•</span>
                    <span class="text-sm text-gov-text">{{ capability }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Technology Stack Overview -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Technology Stack</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- SIEM & Analytics -->
          <div class="card">
            <div class="text-4xl mb-4">📊</div>
            <h3 class="font-bold text-gov-navy mb-3 text-lg">SIEM & Analytics</h3>
            <p class="text-sm text-gov-muted mb-4">
              Centralized log aggregation, correlation, and behavioral analysis for comprehensive threat visibility.
            </p>
            <ul class="space-y-2 text-sm">
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>Real-time log processing</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>User behavior analytics</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>Threat correlation</span>
              </li>
            </ul>
          </div>

          <!-- Endpoint Protection -->
          <div class="card">
            <div class="text-4xl mb-4">💻</div>
            <h3 class="font-bold text-gov-navy mb-3 text-lg">Endpoint Protection</h3>
            <p class="text-sm text-gov-muted mb-4">
              Advanced detection and response capabilities across all endpoints and workloads.
            </p>
            <ul class="space-y-2 text-sm">
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>Malware detection</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>Behavior monitoring</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>Automated response</span>
              </li>
            </ul>
          </div>

          <!-- Network Security -->
          <div class="card">
            <div class="text-4xl mb-4">🌐</div>
            <h3 class="font-bold text-gov-navy mb-3 text-lg">Network Security</h3>
            <p class="text-sm text-gov-muted mb-4">
              Network behavior analysis, DNS security, and advanced threat protection at scale.
            </p>
            <ul class="space-y-2 text-sm">
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>Traffic analysis</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>DNS filtering</span>
              </li>
              <li class="flex gap-2">
                <span class="text-gov-blue">✓</span>
                <span>Threat prevention</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Integration & Automation -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Integration & Automation</h2>
        
        <div class="max-w-4xl mx-auto">
          <div class="card">
            <h3 class="text-xl font-bold text-gov-navy mb-4">SOAR Platform (Security Orchestration, Automation & Response)</h3>
            <p class="text-gov-muted mb-6">
              Our SOAR platform orchestrates automated workflows that connect all security tools and enable rapid, 
              coordinated response to threats across the entire infrastructure.
            </p>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 class="font-bold text-gov-navy mb-3">Automation Capabilities</h4>
                <ul class="space-y-2 text-sm">
                  <li class="flex gap-2">
                    <span class="text-gov-blue">⚡</span>
                    <span>Playbook execution</span>
                  </li>
                  <li class="flex gap-2">
                    <span class="text-gov-blue">⚡</span>
                    <span>Alert enrichment</span>
                  </li>
                  <li class="flex gap-2">
                    <span class="text-gov-blue">⚡</span>
                    <span>Incident orchestration</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 class="font-bold text-gov-navy mb-3">Response Actions</h4>
                <ul class="space-y-2 text-sm">
                  <li class="flex gap-2">
                    <span class="text-gov-blue">⚡</span>
                    <span>Automated containment</span>
                  </li>
                  <li class="flex gap-2">
                    <span class="text-gov-blue">⚡</span>
                    <span>Threat intelligence enrichment</span>
                  </li>
                  <li class="flex gap-2">
                    <span class="text-gov-blue">⚡</span>
                    <span>Notification & escalation</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class SecurityDevicesComponent {
  securityDevices: SecurityDevice[] = [
    {
      number: 1,
      title: 'SOAR + Threat Intelligence Platform (TIP)',
      icon: '🔄',
      description: 'Orchestrates security workflows and responses while enriching alerts with real-time threat intelligence for faster decision-making.',
      capabilities: [
        'Automated incident response playbooks',
        'Real-time threat intelligence integration',
        'Alert enrichment and deduplication',
        'Centralized case management',
      ],
    },
    {
      number: 2,
      title: 'Incident Response Solution / Managed Detection & Response',
      icon: '🚨',
      description: '24×7 managed detection and response services that minimize downtime and ensure rapid containment of incidents.',
      capabilities: [
        '24/7 monitoring and alerting',
        'Rapid incident triage',
        'Containment and remediation',
        'Post-incident analysis',
      ],
    },
    {
      number: 3,
      title: 'Unified Threat Intelligence Platform (UIPT)',
      icon: '🎯',
      description: 'Central intelligence hub that correlates internal telemetry with external feeds to drive automated defense actions.',
      capabilities: [
        'Multi-source threat data collection',
        'Threat correlation and analysis',
        'Automated defense automation',
        'Intelligence sharing capabilities',
      ],
    },
    {
      number: 4,
      title: 'Network Behavior Anomaly Detection (NBAD/NDR)',
      icon: '📡',
      description: 'Uses AI/ML to detect unusual traffic patterns and uncover hidden threats such as lateral movement or command-and-control activity.',
      capabilities: [
        'AI-powered anomaly detection',
        'Lateral movement detection',
        'C2 communication identification',
        'Zero-day threat discovery',
      ],
    },
    {
      number: 5,
      title: 'DNS Security',
      icon: '🔐',
      description: 'Protective DNS blocks malicious domains, prevents data exfiltration, and secures internal and external name resolution.',
      capabilities: [
        'Malicious domain blocking',
        'Data exfiltration prevention',
        'DNS tunneling detection',
        'Policy-based filtering',
      ],
    },
    {
      number: 6,
      title: 'Anti-APT Solution',
      icon: '🛡️',
      description: 'Advanced protection against persistent, targeted attacks by breaking the cyber kill chain at every stage.',
      capabilities: [
        'Kill chain disruption',
        'Advanced exploit prevention',
        'Persistence mechanism detection',
        'Attribution analysis',
      ],
    },
    {
      number: 7,
      title: 'SIEM with UEBA',
      icon: '👁️',
      description: 'Correlates logs and analyzes behavior to detect insider threats, compromised accounts, and sophisticated attacks.',
      capabilities: [
        'User behavior profiling',
        'Insider threat detection',
        'Anomalous activity detection',
        'Risk scoring',
      ],
    },
    {
      number: 8,
      title: 'Network Forensics (Packet Capture & Reconstruction)',
      icon: '🔬',
      description: 'Captures raw traffic for deep investigation and replay of security incidents to provide absolute evidence.',
      capabilities: [
        'Full-packet capture',
        'Traffic replay and analysis',
        'Protocol-level investigation',
        'Evidence preservation',
      ],
    },
    {
      number: 9,
      title: 'WAF with API Security',
      icon: '🌐',
      description: 'Protects applications and APIs from OWASP threats including SQL injection, XSS, and unauthorized access.',
      capabilities: [
        'SQL injection prevention',
        'XSS protection',
        'API rate limiting',
        'Bot mitigation',
      ],
    },
    {
      number: 10,
      title: 'Database Access Management (DAM)',
      icon: '🗄️',
      description: 'Controls and audits database access with role-based policies and real-time monitoring to safeguard sensitive data.',
      capabilities: [
        'Access control policies',
        'Real-time monitoring',
        'Compliance auditing',
        'Data masking capabilities',
      ],
    },
  ];
}
