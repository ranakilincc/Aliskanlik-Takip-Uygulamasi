import { Component, inject, computed, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HabitsService } from '../../services/habits.service';
import { HabitCardComponent } from '../../components/habit-card/habit-card.component';
import { ConfirmDialogComponent } from '../../../../shared/components/confirm-dialog/confirm-dialog.component';
import { EmptyStateComponent } from '../../../../shared/components/empty-state/empty-state.component';

@Component({
  selector: 'app-habits-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatButtonModule, MatSelectModule, FormsModule,
    HabitCardComponent, EmptyStateComponent
  ],
  templateUrl: './habits-list.component.html'
})
export class HabitsListComponent {
  private habitsService = inject(HabitsService);
  private dialog = inject(MatDialog);
  router = inject(Router);

  filtre = signal<'hepsi' | 'yapilan' | 'yapilmayan'>('hepsi');
  siralama = signal<'tarih' | 'seri'>('tarih');

  filtrelenmisHabits = computed(() => {
    const bugun = new Date().toISOString().split('T')[0];
    let liste = this.habitsService.habits();

    if (this.filtre() === 'yapilan') {
      liste = liste.filter(h => h.tamamlananGunler.includes(bugun));
    } else if (this.filtre() === 'yapilmayan') {
      liste = liste.filter(h => !h.tamamlananGunler.includes(bugun));
    }

    if (this.siralama() === 'seri') {
      liste = [...liste].sort((a, b) =>
        this.habitsService.streakHesapla(b.tamamlananGunler) -
        this.habitsService.streakHesapla(a.tamamlananGunler)
      );
    } else {
      liste = [...liste].sort((a, b) =>
        new Date(b.eklenmeTarihi).getTime() - new Date(a.eklenmeTarihi).getTime()
      );
    }

    return liste;
  });

  gunIsaretle(id: number): void {
    this.habitsService.gunIsaretle(id);
  }

  sil(id: number): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { mesaj: 'Bu alışkanlığı silmek istediğinize emin misiniz?' }
    });
    ref.afterClosed().subscribe((onaylandi: boolean) => {
      if (onaylandi) this.habitsService.sil(id);
    });
  }

  filtreGuncelle(deger: 'hepsi' | 'yapilan' | 'yapilmayan'): void {
    this.filtre.set(deger);
  }

  siralamaGuncelle(deger: 'tarih' | 'seri'): void {
    this.siralama.set(deger);
  }
}