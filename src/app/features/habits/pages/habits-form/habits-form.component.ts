import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { HabitsService } from '../../services/habits.service';
import { noWhitespaceValidator } from '../../../../shared/validators/no-whitespace.validator';
import { UnsavedChanges } from '../../../../core/guards/unsaved-changes.guard';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-habits-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatSnackBarModule, RouterLink 
  ],
  templateUrl: './habits-form.component.html',
  styleUrl: './habits-form.component.scss'
})
export class HabitsFormComponent implements OnInit, UnsavedChanges {
  private fb = inject(FormBuilder);
  private habitsService = inject(HabitsService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  private snackBar = inject(MatSnackBar);

  duzenlemeId: number | null = null;
  kaydedildi = false;

  form = this.fb.group({
    ad: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(40), noWhitespaceValidator]],
    aciklama: ['', [Validators.maxLength(150)]],
    kategori: ['Diğer', Validators.required],
    siklik: ['günlük', Validators.required],
    hedef: [''],
    renk: ['#4caf50']
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.duzenlemeId = +id;
      const habit = this.habitsService.getById(this.duzenlemeId);
      if (habit) {
        this.form.patchValue(habit);
      }
    }
  }

  kaydedilmemisDegisiklikVar(): boolean {
    return this.form.dirty && !this.kaydedildi;
  }

  kaydet(): void {
    if (this.form.invalid) return;

    const deger = this.form.value as any;

    if (this.duzenlemeId) {
      this.habitsService.guncelle(this.duzenlemeId, deger);
    } else {
      this.habitsService.ekle({ ...deger, aktif: true });
    }

    this.kaydedildi = true;


    const mesaj = this.duzenlemeId 
      ? 'Alışkanlık başarıyla güncellendi! 💾' 
      : 'Yeni alışkanlık başarıyla eklendi! ✨';

    this.snackBar.open(
    this.duzenlemeId ? 'Alışkanlık güncellendi! ✅' : 'Yeni alışkanlık başarıyla eklendi! ✨',
    'Kapat',
    {
      duration: 3000,
      panelClass: ['merkez-liste-snackbar']
    }
    );

    this.router.navigate(['/aliskanliklar']);
  }

  iptal(): void {
    this.router.navigate(['/aliskanliklar']);
  }
}