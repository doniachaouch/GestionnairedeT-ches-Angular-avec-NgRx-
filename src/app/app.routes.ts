import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () => import('./auth/components/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'todos',
    loadComponent: () => import('./todo/pages/todos-page/todos-page.component').then(m => m.TodosPageComponent)
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
