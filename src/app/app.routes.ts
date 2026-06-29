import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'aliskanliklar', pathMatch: 'full' },
  {
    path: 'aliskanliklar',
    loadChildren: () =>
      import('./features/habits/habits.routes').then(m => m.HABITS_ROUTES)
  }
];
