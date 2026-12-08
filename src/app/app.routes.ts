import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Ievgen Bilion | Full Stack Developer',
    loadComponent: () => import('./pages/main-layout/main-layout').then((m) => m.MainLayout),
  },
  {
    path: 'privacy-policy',
    title: 'Privacy Policy | Ievgen Bilion',
    loadComponent: () =>
      import('./pages/privacy-policy/privacy-policy').then((m) => m.PrivacyPolicy),
  },
  {
    path: 'impressum',
    title: 'Impressum | Ievgen Bilion',
    loadComponent: () => import('./pages/impressum/impressum').then((m) => m.Impressum),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
