import { Component, Inject } from '@angular/core';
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
      <button mat-button (click)="iptal()">İptal</button>
      <button mat-raised-button color="warn" (click)="onayla()">Evet, Sil</button>
    </mat-dialog-actions>
  `
})
export class ConfirmDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData
  ) {}

  onayla() { this.dialogRef.close(true); }
  iptal()  { this.dialogRef.close(false); }
}