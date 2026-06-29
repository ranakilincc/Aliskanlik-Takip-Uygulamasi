import { Routes } from '@angular/router';
import { unsavedChangesGuard } from '../../core/guards/unsaved-changes.guard';

export const HABITS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/habits-list/habits-list.component').then(m => m.HabitsListComponent)
  },
  {
    path: 'ekle',
    loadComponent: () =>
      import('./pages/habits-form/habits-form.component').then(m => m.HabitsFormComponent),
    canDeactivate: [unsavedChangesGuard]
  },
  {
    path: ':id/duzenle',
    loadComponent: () =>
      import('./pages/habits-form/habits-form.component').then(m => m.HabitsFormComponent),
    canDeactivate: [unsavedChangesGuard]
  }
];