import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-gov-navy text-white border-t-4 border-gov-blue shadow-lg">
      <div class="container-gov py-12 md:py-16">
        <!-- Main Footer Content -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <!-- About -->
          <div>
            <h3 class="font-bold text-lg text-white mb-4">About RSOC</h3>
            <p class="text-sm opacity-90 leading-relaxed">
              The Rajasthan Security Operations Center provides 24/7 monitoring, advanced threat detection, and rapid incident response to safeguard the state's digital infrastructure.
            </p>
          </div>

          <!-- Quick Links -->
          <div>
            <h3 class="font-bold text-lg text-white mb-4">Quick Links</h3>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/services" class="opacity-80 hover:opacity-100">Services</a></li>
              <li><a routerLink="/about" class="opacity-80 hover:opacity-100">About Us</a></li>
              <li><a routerLink="/careers" class="opacity-80 hover:opacity-100">Careers</a></li>
              <li><a routerLink="/contact" class="opacity-80 hover:opacity-100">Contact</a></li>
            </ul>
          </div>

          <!-- Contact Information -->
          <div>
            <h3 class="font-bold text-lg text-white mb-4">Contact Details</h3>
            <div class="text-sm space-y-3">
              <div>
                <p class="opacity-75 text-xs">Email</p>
                <p><a href="mailto:rsoc@rajasthan.gov.in" class="opacity-90 hover:opacity-100">rsoc@rajasthan.gov.in</a></p>
              </div>
              <div>
                <p class="opacity-75 text-xs">Emergency Hotline (24/7)</p>
                <p><a href="tel:+919571689705" class="opacity-90 hover:opacity-100">+91 9571 689 705</a></p>
              </div>
              <div>
                <p class="opacity-75 text-xs">Official Website</p>
                <p><a href="https://doitc.rajasthan.gov.in" target="_blank" rel="noopener noreferrer" class="opacity-90 hover:opacity-100">DOITC Rajasthan</a></p>
              </div>
            </div>
          </div>
        </div>

        <!-- Address and Compliance -->
        <div class="border-t border-white/20 pt-8 mb-8">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <!-- Official Address -->
            <div>
              <h4 class="font-semibold text-white mb-3">Official Address</h4>
              <p class="text-sm opacity-80 leading-relaxed">
                Rajasthan Security Operations Center<br>
                Bhamashah State Data Center<br>
                Jaipur, Rajasthan 302031<br>
                India
              </p>
            </div>

            <!-- Government Compliance Notice -->
            <div>
              <h4 class="font-semibold text-white mb-3">Government Compliance</h4>
              <p class="text-sm opacity-80 leading-relaxed">
                This website is an official portal of the Government of Rajasthan. All content is subject to applicable laws and regulations. For grievances related to this website, please contact the webmaster.
              </p>
            </div>
          </div>
        </div>

        <!-- Bottom Footer -->
        <div class="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-xs opacity-75">
            © 2026 Rajasthan Security Operations Center. All Rights Reserved.
          </p>
          <div class="flex gap-6 text-xs">
            <a href="#" class="opacity-75 hover:opacity-100">Privacy Policy</a>
            <a href="#" class="opacity-75 hover:opacity-100">Terms of Use</a>
            <a href="#" class="opacity-75 hover:opacity-100">Accessibility</a>
          </div>
        </div>
      </div>

      <!-- Government Branding Strip -->
      <div class="bg-gov-blue-dark border-t border-white/10 py-3 text-center text-xs text-gray-300">
        <p>Protecting Digital Trust | Government of Rajasthan</p>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
