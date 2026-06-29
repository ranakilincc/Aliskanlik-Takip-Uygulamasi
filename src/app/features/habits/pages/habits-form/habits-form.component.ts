import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { HabitsService } from '../../services/habits.service';
import { noWhitespaceValidator } from '../../../../shared/validators/no-whitespace.validator';
import { UnsavedChanges } from '../../../../core/guards/unsaved-changes.guard';

@Component({
  selector: 'app-habits-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule
  ],
  templateUrl: './habits-form.component.html'
})
export class HabitsFormComponent implements OnInit, UnsavedChanges {
  private fb = inject(FormBuilder);
  private habitsService = inject(HabitsService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  duzenlemeId: number | null = null;
  kaydedildi = false;

  form = this.fb.group({
    ad: ['', [Validators.required, Validators.minLength(2), noWhitespaceValidator]],
    kategori: ['Diğer', Validators.required],
    aciklama: [''],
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
    this.router.navigate(['/aliskanliklar']);
  }

  iptal(): void {
    this.router.navigate(['/aliskanliklar']);
  }
}