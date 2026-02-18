import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface TeamMember {
  role: string;
  description: string;
  icon?: string;
}

interface Value {
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <!-- Page Header -->
    <section class="bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white py-12 md:py-16">
      <div class="container-gov">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 text-white">About RSOC</h1>
        <p class="text-base md:text-lg opacity-95 max-w-2xl text-gray-100">
          The Rajasthan Security Operations Center serves as the frontline defense against cyber threats,
          providing 24/7 monitoring, advanced threat intelligence, and rapid incident response.
        </p>
      </div>
    </section>

    <!-- Mission Statement -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div class="card text-center">
            <div class="text-5xl mb-4">🎯</div>
            <h3 class="text-xl font-bold text-gov-navy mb-3">Our Mission</h3>
            <p class="text-gov-muted">
              To protect Rajasthan's digital ecosystem by delivering continuous security monitoring, 
              proactive threat detection, and rapid incident response while maintaining cyber resilience.
            </p>
          </div>

          <div class="card text-center">
            <div class="text-5xl mb-4">👁️</div>
            <h3 class="text-xl font-bold text-gov-navy mb-3">Our Vision</h3>
            <p class="text-gov-muted">
              To be a world-class Security Operations Center that protects critical infrastructure 
              and maintains public trust through cutting-edge technology and expert personnel.
            </p>
          </div>

          <div class="card text-center">
            <div class="text-5xl mb-4">🛡️</div>
            <h3 class="text-xl font-bold text-gov-navy mb-3">Our Commitment</h3>
            <p class="text-gov-muted">
              Safeguard the state's digital assets with unwavering dedication, transparency, 
              and accountability to the people of Rajasthan.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- What We Do -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">What We Do</h2>
        <p class="text-center text-gov-muted max-w-2xl mx-auto mb-12">
          The RSOC continuously monitors, detects, and responds to cyber threats to protect 
          critical digital infrastructure across Rajasthan.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="flex gap-4">
            <div class="text-4xl flex-shrink-0">📊</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Real-Time Monitoring</h3>
              <p class="text-gov-muted text-sm">
                We analyze security events in real time from networks, endpoints, applications, 
                and cloud environments to identify suspicious activities.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-4xl flex-shrink-0">🔍</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Vulnerability Detection</h3>
              <p class="text-gov-muted text-sm">
                We identify vulnerabilities and misconfigurations in systems and applications 
                to prevent exploitation by threat actors.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-4xl flex-shrink-0">⚡</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Incident Response</h3>
              <p class="text-gov-muted text-sm">
                Our team responds swiftly to confirmed incidents, containing threats and 
                restoring systems to normal operations.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="text-4xl flex-shrink-0">🎓</div>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Threat Intelligence</h3>
              <p class="text-gov-muted text-sm">
                We leverage global threat feeds and advanced analytics to identify emerging 
                threats and attack patterns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Our Core Values</h2>
        <p class="text-center text-gov-muted max-w-2xl mx-auto mb-12">
          These principles guide every decision and action we take at RSOC.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div *ngFor="let value of values" class="card">
            <div class="text-3xl mb-3">{{ value.icon }}</div>
            <h3 class="font-bold text-gov-navy mb-3">{{ value.title }}</h3>
            <p class="text-sm text-gov-muted">{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Organizational Structure -->
    <section class="section-spacing bg-white border-t border-gov-border">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Our Team</h2>
        <p class="text-center text-gov-muted max-w-2xl mx-auto mb-12">
          Driven by expertise and commitment, our team serves as the frontline defense against cyber threats.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div *ngFor="let member of teamStructure" class="card text-center">
            <div class="text-4xl mb-4">{{ member.icon }}</div>
            <h3 class="font-bold text-gov-navy mb-3">{{ member.role }}</h3>
            <p class="text-sm text-gov-muted">{{ member.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Key Statistics -->
    <section class="section-spacing bg-gradient-to-r from-gov-navy via-gov-blue to-gov-blue-dark text-white">
      <div class="container-gov">
        <h2 class="text-3xl md:text-4xl font-bold mb-12 text-center text-white">By The Numbers</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-5xl font-bold mb-3">24/7</div>
            <p class="opacity-90">Continuous Monitoring</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold mb-3">&lt;5 min</div>
            <p class="opacity-90">Mean Time to Detect</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold mb-3">99.9%</div>
            <p class="opacity-90">Service Availability</p>
          </div>
          <div class="text-center">
            <div class="text-5xl font-bold mb-3">Global</div>
            <p class="opacity-90">Multi-Region Coverage</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose RSOC -->
    <section class="section-spacing bg-gov-light-grey">
      <div class="container-gov">
        <h2 class="text-3xl font-bold text-gov-navy mb-4 text-center">Why Choose RSOC?</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div class="flex gap-4">
            <span class="text-gov-blue text-2xl font-bold flex-shrink-0">✓</span>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Expert Analysts</h3>
              <p class="text-gov-muted text-sm">
                Our team of certified cybersecurity professionals brings deep knowledge 
                and experience in threat analysis and incident response.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <span class="text-gov-blue text-2xl font-bold flex-shrink-0">✓</span>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Advanced Technology</h3>
              <p class="text-gov-muted text-sm">
                We utilize SIEM, SOAR, EDR, and threat intelligence platforms 
                for comprehensive visibility and automated response.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <span class="text-gov-blue text-2xl font-bold flex-shrink-0">✓</span>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Proactive Threat Hunting</h3>
              <p class="text-gov-muted text-sm">
                We actively search for hidden threats before they can cause harm, 
                ensuring risks are identified early.
              </p>
            </div>
          </div>

          <div class="flex gap-4">
            <span class="text-gov-blue text-2xl font-bold flex-shrink-0">✓</span>
            <div>
              <h3 class="font-bold text-gov-navy mb-2">Compliance-Ready</h3>
              <p class="text-gov-muted text-sm">
                Our operations align with industry standards and regulatory requirements, 
                supporting audits and compliance initiatives.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-spacing bg-gov-blue text-white">
      <div class="container-gov text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white">Interested in Learning More?</h2>
        <p class="text-lg opacity-90 mb-8 max-w-2xl mx-auto text-gray-100">
          Explore our services or get in touch with our team to discuss how RSOC can protect your organization.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a routerLink="/services" class="btn-primary bg-white text-gov-blue hover:bg-gov-light-grey">
            Explore Services
          </a>
          <a routerLink="/contact" class="btn-secondary border-white text-white hover:bg-white hover:text-gov-blue">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  values: Value[] = [
    {
      title: 'Resilience',
      description: 'Build robust systems that withstand and recover from cyber attacks.',
      icon: '🏗️',
    },
    {
      title: 'Proactiveness',
      description: 'Anticipate and address threats before they escalate.',
      icon: '🎯',
    },
    {
      title: 'Rapid Response',
      description: 'Respond quickly to incidents and minimize impact.',
      icon: '⚡',
    },
    {
      title: 'Integrity',
      description: 'Maintain highest standards in all security operations.',
      icon: '✓',
    },
  ];

  teamStructure: TeamMember[] = [
    {
      role: 'L1 Analysts',
      description: 'Monitor real-time alerts and perform initial triage of security incidents.',
      icon: '👀',
    },
    {
      role: 'L2 Analysts',
      description: 'Conduct deep-dive forensic analysis and investigate complex threats.',
      icon: '🔍',
    },
    {
      role: 'L3 Experts',
      description: 'Lead threat hunting operations and advanced incident response strategies.',
      icon: '🎯',
    },
    {
      role: 'SOC Engineers',
      description: 'Maintain SIEM infrastructure and develop automation workflows.',
      icon: '⚙️',
    },
  ];
}
