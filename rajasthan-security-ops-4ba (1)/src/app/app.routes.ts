import { Routes } from '@angular/router';
import { LayoutComponent } from './shared/layout/layout.component';
import { HomeComponent } from './pages/home/home.component';
import { ServicesComponent } from './pages/services/services.component';
import { SecurityDevicesComponent } from './pages/security-devices/security-devices.component';
import { RFPsComponent } from './pages/rfps/rfps.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { GalleryComponent } from './pages/gallery/gallery.component';
import { AboutComponent } from './pages/about/about.component';
import { PlaceholderComponent } from './pages/placeholder/placeholder.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'services', component: ServicesComponent },
      {
        path: 'security-providers',
        component: PlaceholderComponent,
        data: { pageTitle: 'Security Service Providers', pageDescription: 'our trusted partners' },
      },
      {
        path: 'careers',
        component: PlaceholderComponent,
        data: { pageTitle: 'Join Our Team', pageDescription: 'career opportunities' },
      },
      {
        path: 'trainings',
        component: PlaceholderComponent,
        data: { pageTitle: 'Training Programs', pageDescription: 'professional development' },
      },
      { path: 'security-devices', component: SecurityDevicesComponent },
      {
        path: 'news',
        component: PlaceholderComponent,
        data: { pageTitle: 'News & Events', pageDescription: 'latest updates' },
      },
      { path: 'rfps', component: RFPsComponent },
      {
        path: 'downloads',
        component: PlaceholderComponent,
        data: { pageTitle: 'Downloads & Resources', pageDescription: 'helpful resources' },
      },
      { path: 'projects', component: ProjectsComponent },
      { path: 'gallery', component: GalleryComponent },
      { path: 'about', component: AboutComponent },
      {
        path: 'contact',
        component: PlaceholderComponent,
        data: { pageTitle: 'Contact Us', pageDescription: 'getting in touch' },
      },
    ],
  },
];
