import { Injectable, computed, inject } from '@angular/core';
import { HabitsService } from './habits.service';
import { Achievement, AchievementDurum } from '../../../core/models/achievement.model';

const ACHIEVEMENTS: Achievement[] = [
  { id: 'ilk-adim', baslik: 'İlk Adım', aciklama: 'İlk alışkanlığını ekle', ikon: '🌱', hedefSayi: 1, tip: 'toplam' },
  { id: 'uc-gun', baslik: '3 Günlük Seri', aciklama: '3 gün üst üste tamamla', ikon: '🔥', hedefSayi: 3, tip: 'seri' },
  { id: 'yedi-gun', baslik: 'Haftalık Şampiyon', aciklama: '7 gün üst üste tamamla', ikon: '🏆', hedefSayi: 7, tip: 'seri' },
  { id: 'otuz-gun', baslik: 'Aylık Usta', aciklama: '30 gün üst üste tamamla', ikon: '👑', hedefSayi: 30, tip: 'seri' },
  { id: 'on-tamamlama', baslik: 'Azimli', aciklama: 'Toplam 10 kez işaretle', ikon: '⭐', hedefSayi: 10, tip: 'toplam' },
  { id: 'elli-tamamlama', baslik: 'Kararlı', aciklama: 'Toplam 50 kez işaretle', ikon: '💎', hedefSayi: 50, tip: 'toplam' },
  { id: 'bes-alıskanlik', baslik: 'Çok Yönlü', aciklama: '5 farklı alışkanlık ekle', ikon: '🎯', hedefSayi: 5, tip: 'kategori' },
];

@Injectable({ providedIn: 'root' })
export class AchievementsService {
  private habitsService = inject(HabitsService);

  achievements = computed<AchievementDurum[]>(() => {
    const habits = this.habitsService.habits();
    const toplamTamamlama = habits.reduce((acc, h) => acc + h.tamamlananGunler.length, 0);
    const enUzunSeri = habits.length
      ? Math.max(...habits.map(h => this.habitsService.streakHesapla(h.tamamlananGunler)))
      : 0;
    const aliskanlikSayisi = habits.length;

    return ACHIEVEMENTS.map(a => {
      let mevcutSayi = 0;
      if (a.tip === 'seri') mevcutSayi = enUzunSeri;
      else if (a.tip === 'toplam') mevcutSayi = a.id === 'ilk-adim' ? aliskanlikSayisi : toplamTamamlama;
      else if (a.tip === 'kategori') mevcutSayi = aliskanlikSayisi;

      const kazanildi = mevcutSayi >= a.hedefSayi;
      const yuzde = Math.min(100, (mevcutSayi / a.hedefSayi) * 100);

      return { ...a, mevcutSayi, kazanildi, yuzde };
    });
  });

  kazanilanRozetler = computed(() =>
    this.achievements().filter(a => a.kazanildi)
  );

  kilitliRozetler = computed(() =>
    this.achievements().filter(a => !a.kazanildi)
  );
}