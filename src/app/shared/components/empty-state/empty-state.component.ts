import { Component, Input, Output, EventEmitter } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [MatButtonModule],
  template: `
    <div style="text-align:center; padding: 40px;">
      <p>{{ mesaj }}</p>
      <button mat-raised-button color="primary" (click)="aksiyonTiklandi.emit()">
        {{ butonYazisi }}
      </button>
    </div>
  `
})
export class EmptyStateComponent {
  @Input() mesaj = 'Henüz kayıt yok.';
  @Input() butonYazisi = 'Ekle';
  @Output() aksiyonTiklandi = new EventEmitter<void>();
}