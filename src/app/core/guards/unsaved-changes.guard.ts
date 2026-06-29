import { CanDeactivateFn } from '@angular/router';

export interface UnsavedChanges {
  kaydedilmemisDegisiklikVar(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<UnsavedChanges> = (component) => {
  if (component.kaydedilmemisDegisiklikVar()) {
    return confirm('Kaydedilmemiş değişiklikler var. Çıkmak istediğinize emin misiniz?');
  }
  return true;
};