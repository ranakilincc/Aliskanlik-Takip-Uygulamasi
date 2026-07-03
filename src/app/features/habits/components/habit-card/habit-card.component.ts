import { Component, Input, Output, EventEmitter, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { Habit } from '../../../../core/models/habit.model';
import { HabitsService } from '../../services/habits.service';
import { StreakPipe } from '../../../../shared/pipes/streak.pipe';
import { HighlightDirective } from '../../../../shared/directives/highlight.directive';

@Component({
  selector: 'app-habit-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterLink, StreakPipe, HighlightDirective],
  templateUrl: './habit-card.component.html',
  styleUrl: './habit-card.component.scss'
})
export class HabitCardComponent {
  @Input() habit!: Habit;
  @Output() isaretle = new EventEmitter<number>();
  @Output() sil = new EventEmitter<number>();

  private habitsService = inject(HabitsService);

  bugun = new Date().toISOString().split('T')[0];

  streak = computed(() =>
    this.habitsService.streakHesapla(this.habit.tamamlananGunler)
  );

  bugunYapildiMi(): boolean {
    return this.habit.tamamlananGunler.includes(this.bugun);
  }

  kategoriEmoji(kategori: string): string {
  const emojiler: Record<string, string> = {
    'Eğitim': '',
    'Spor': '',
    'Sağlık': '',
    'Finans': '',
    'Diğer': ''
  };
  return emojiler[kategori] ?? '📌';
}
}