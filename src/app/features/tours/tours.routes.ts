import { Routes } from '@angular/router';

export const TOURS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./tours-list/tours-list.component').then((m) => m.ToursListComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./tour-detail/tour-detail.component').then((m) => m.TourDetailComponent),
  },
];
