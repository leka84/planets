import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/planets/pages/planet-list/planet-list-container.component')
      .then(m => m.PlanetListContainerComponent)
  },
  {
    path: 'planets/:id',
    loadComponent: () => import('./features/planets/pages/planet-detail/planet-detail-container.component')
      .then(m => m.PlanetDetailContainerComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
