import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule],
  template: `
    <mat-form-field appearance="outline" style="width:100%">
      <mat-label>{{ label }}</mat-label>
      <input matInput [formControl]="control" [placeholder]="placeholder">
      @if (control.hasError('required') && control.touched) {
        <mat-error>{{ label }} zorunludur.</mat-error>
      }
      @if (control.hasError('whitespace') && control.touched) {
        <mat-error>Sadece boşluk olamaz.</mat-error>
      }
    </mat-form-field>
  `
})
export class FormFieldComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() control = new FormControl('');
}