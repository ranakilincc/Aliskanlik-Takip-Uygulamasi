import { Injectable, signal, computed } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Habit } from '../../../core/models/habit.model';
import { StorageService } from '../../../core/services/storage.service';

const STORAGE_KEY = 'aliskanliklar';

@Injectable({ providedIn: 'root' })
export class HabitsService {

  private _habits = signal<Habit[]>([]);
  habits = this._habits.asReadonly();

  private habitsSubject = new BehaviorSubject<Habit[]>([]);
  habits$: Observable<Habit[]> = this.habitsSubject.asObservable();

  constructor(private storage: StorageService) {
    const stored = this.storage.get<Habit[]>(STORAGE_KEY) ?? [];
    this._habits.set(stored);
    this.habitsSubject.next(stored);
  }

  private save(list: Habit[]): void {
    this._habits.set(list);
    this.habitsSubject.next(list);
    this.storage.set(STORAGE_KEY, list);
  }

  getAll(): Habit[] {
    return this._habits();
  }

  getById(id: number): Habit | undefined {
    return this._habits().find(h => h.id === id);
  }

  ekle(habit: Omit<Habit, 'id' | 'eklenmeTarihi' | 'tamamlananGunler'>): void {
    const yeni: Habit = {
      ...habit,
      id: Date.now(),
      tamamlananGunler: [],
      eklenmeTarihi: new Date().toISOString()
    };
    this.save([...this._habits(), yeni]);
  }

  guncelle(id: number, updates: Partial<Habit>): void {
    const liste = this._habits().map(h => h.id === id ? { ...h, ...updates } : h);
    this.save(liste);
  }

  sil(id: number): void {
    this.save(this._habits().filter(h => h.id !== id));
  }

  gunIsaretle(id: number): void {
    const bugun = new Date().toISOString().split('T')[0];
    const habit = this.getById(id);
    if (!habit) return;

    let gunler = [...habit.tamamlananGunler];
    if (gunler.includes(bugun)) {
      gunler = gunler.filter(g => g !== bugun);
    } else {
      gunler.push(bugun);
    }
    this.guncelle(id, { tamamlananGunler: gunler });
  }

  streakHesapla(tamamlananGunler: string[]): number {
    if (!tamamlananGunler.length) return 0;

    const sorted = [...tamamlananGunler].sort().reverse();
    let streak = 0;
    const kontrol = new Date();

    for (const gun of sorted) {
      const kontrol_str = kontrol.toISOString().split('T')[0];
      if (gun === kontrol_str) {
        streak++;
        kontrol.setDate(kontrol.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }
}