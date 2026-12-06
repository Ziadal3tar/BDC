import { Routes } from '@angular/router';
import { loginGuard } from './services/login.guard';

const loadDetails = () => import('./component/service-details/service-details.component').then(module => module.ServiceDetailsComponent);
const loadDashboard = () => import('./component/control-panel/control-panel.component').then(module => module.ControlPanelComponent);

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', title: 'Brain Development Coaching | BDC', loadComponent: () => import('./component/home/home.component').then(module => module.HomeComponent) },
  { path: 'blog/:slug', title: 'BDC Journal', data: { kind: 'blog' }, loadComponent: loadDetails },
  { path: 'services/AutismProgram', title: 'Autism Program | BDC', loadComponent: () => import('./component/aris7/aris7.component').then(module => module.ARIS7Component) },
  { path: 'services/:slug', title: 'Programs | BDC', data: { kind: 'services' }, loadComponent: loadDetails },
  { path: 'help/:slug', title: 'Who We Help | BDC', data: { kind: 'help' }, loadComponent: loadDetails },
  { path: 'admin', title: 'Staff Sign In | BDC', loadComponent: () => import('./component/login/login.component').then(module => module.LoginComponent) },
  { path: 'admin/:adminName', title: 'Staff Workspace | BDC', canActivate: [loginGuard], loadComponent: loadDashboard },
  { path: '**', redirectTo: 'home' }
];
