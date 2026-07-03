import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDark = signal<boolean>(false);

  constructor() {
    const saved = localStorage.getItem('dark-mode');
    if (saved === 'true') {
      this.isDark.set(true);
      document.body.classList.add('dark-mode');
    }
  }

  toggle(): void {
    const yeni = !this.isDark();
    this.isDark.set(yeni);
    localStorage.setItem('dark-mode', String(yeni));
    if (yeni) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }
}