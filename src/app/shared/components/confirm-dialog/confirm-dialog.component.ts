import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

export interface DialogData {
  mesaj: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Onay</h2>
    <mat-dialog-content>{{ data.mesaj }}</mat-dialog-content>
    <mat-dialog-actions align="end">
      
      <button type="button" class="iptal-btn" (click)="iptal()">İptal</button>
      
      <button mat-raised-button class="sil-btn" (click)="onayla()">Evet, Sil</button>
      
    </mat-dialog-actions>
  `,
  styles: [`
    .iptal-btn {
      background: transparent;
      border: none;
      font-weight: 500;
      font-size: 14px;
      padding: 8px 16px;
      cursor: pointer;
      outline: none; /* Çirkin siyah çerçeveyi yok eder */
    }
    .sil-btn {
      background-color: #d32f2f !important;
      color: white !important;
      font-weight: bold;
    }
  `]
})
export class ConfirmDialogComponent {
  private dialogRef = inject(MatDialogRef<ConfirmDialogComponent>);
  public data = inject<DialogData>(MAT_DIALOG_DATA);

  onayla() { this.dialogRef.close(true); }
  iptal()  { this.dialogRef.close(false); }
}