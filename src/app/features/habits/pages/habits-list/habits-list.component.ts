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
import { Chart, registerables } from 'chart.js';
import { StreakPipe } from '../../../../shared/pipes/streak.pipe';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import confetti from 'canvas-confetti';

@Component({
  selector: 'app-habits-list',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatButtonModule, MatSelectModule, FormsModule,
    HabitCardComponent, EmptyStateComponent,
    BaseChartDirective , StreakPipe
  ],
  templateUrl: './habits-list.component.html'
})
export class HabitsListComponent {
  private habitsService = inject(HabitsService);
  private dialog = inject(MatDialog);
  router = inject(Router);

  constructor() {
    Chart.register(...registerables);
  }

  filtre = signal<'hepsi' | 'yapilan' | 'yapilmayan'>('hepsi');
  siralama = signal<'tarih' | 'seri'>('tarih');

  bugun = new Date().toISOString().split('T')[0];

  toplamTamamlanan = computed(() =>
    this.habitsService.habits().filter(h =>
      h.tamamlananGunler.includes(this.bugun)
    ).length
  );

  toplamDevamEden = computed(() =>
    this.habitsService.habits().filter(h =>
      this.habitsService.streakHesapla(h.tamamlananGunler) > 0
    ).length
  );

  // Seviye Sistemi: Kullanıcının eforuna göre fidan büyür ve çubuk dolar
  kullaniciSeviyesi = computed(() => {
    // Toplam işaretlenen gün sayısını buluyoruz
    const toplam = this.habitsService.habits().reduce((acc, habit) => acc + habit.tamamlananGunler.length, 0);

    let seviye = { ikon: '', baslik: '', mesaj: '', renk: '', yuzde: 0, kalan: 0 };

    if (toplam < 5) {
      // 0-5 arası: Tohum
      seviye = { ikon: '🌱', baslik: 'Tohum', mesaj: 'Yolculuk yeni başlıyor!', renk: '#795548', yuzde: (toplam / 5) * 100, kalan: 5 - toplam };
    } else if (toplam < 15) {
      // 5-15 arası: Fidan
      seviye = { ikon: '🌿', baslik: 'Fidan', mesaj: 'Alışkanlıkların kök salıyor!', renk: '#2e7d32', yuzde: ((toplam - 5) / 10) * 100, kalan: 15 - toplam };
    } else if (toplam < 30) {
      // 15-30 arası: Ağaç
      seviye = { ikon: '🌳', baslik: 'Ağaç', mesaj: 'Harika bir istikrar!', renk: '#1b5e20', yuzde: ((toplam - 15) / 15) * 100, kalan: 30 - toplam };
    } else {
      // 30+ Orman (Maksimum seviye)
      seviye = { ikon: '🌎', baslik: 'Orman', mesaj: 'Kendi ekosistemini kurdun!', renk: '#00695c', yuzde: 100, kalan: 0 };
    }

    return seviye;
  });

  enUzunSeri = computed(() => {
    const seriler = this.habitsService.habits().map(h =>
      this.habitsService.streakHesapla(h.tamamlananGunler)
    );
    return seriler.length ? Math.max(...seriler) : 0;
  });

  filtrelenmisHabits = computed(() => {
    let liste = this.habitsService.habits();

    if (this.filtre() === 'yapilan') {
      liste = liste.filter(h => h.tamamlananGunler.includes(this.bugun));
    } else if (this.filtre() === 'yapilmayan') {
      liste = liste.filter(h => !h.tamamlananGunler.includes(this.bugun));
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

 
  grafikVerisi = computed<ChartConfiguration<'bar'>['data']>(() => {
    const habits = this.habitsService.habits();
    const son7GunLabel: string[] = [];
    const tamamlanmaVerisi: number[] = [];

    // Son 7 günü geriye doğru hesapla
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      
      const tarihStr = d.toISOString().split('T')[0]; 
      const gunAdi = d.toLocaleDateString('tr-TR', { weekday: 'short' }); 

      son7GunLabel.push(gunAdi);

      // O gün tamamlanan alışkanlık sayısını bul
      const oGunTamamlanan = habits.filter(h => h.tamamlananGunler.includes(tarihStr)).length;
      tamamlanmaVerisi.push(oGunTamamlanan);
    }

    return {
      labels: son7GunLabel,
      datasets: [
        {
          data: tamamlanmaVerisi,
          label: 'Tamamlanan',
          backgroundColor: '#2e7d32', // Senin temanın yeşili
          borderRadius: 6,
          barThickness: 24
        }
      ]
    };
  });

 
  grafikAyarlari: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false } // Daha temiz görünüm için lejant kapalı
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 }, // Sayılar 1, 2, 3 diye artsın
        grid: { color: '#333333' }
      },
      x: {
        grid: { display: false }
      }
    }
    // habits-list.component.ts içinde grafikAyarlari'na ekle:
  };

  gunIsaretle(id: number): void {
    this.habitsService.gunIsaretle(id);

    const habit = this.habitsService.getById(id);
  const bugun = new Date().toISOString().split('T')[0];
  if (habit?.tamamlananGunler.includes(bugun)) {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  }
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

  gunBilgisiGoster(gun: any) {
  const mesaj = gun.tamamlananAliskanliklar.length > 0 
    ? `Tarih: ${gun.tarih}\nTamamlananlar: ${gun.tamamlananAliskanliklar.join(', ')}` 
    : `Tarih: ${gun.tarih}\nBu gün hiçbir alışkanlık tamamlanmadı.`;
  
  alert(mesaj); 
}

  takvimVerisi = computed(() => {
    const simdi = new Date();
    const yil = simdi.getFullYear();
    const ay = simdi.getMonth(); // 0-11 arası
    
    // Ayın kaç gün çektiğini bul (0. gün bir sonraki ayın son günüdür)
    const ayinGunSayisi = new Date(yil, ay + 1, 0).getDate();
    const ayAdi = simdi.toLocaleDateString('tr-TR', { month: 'long' });

    const gunler = [];
    for (let i = 1; i <= ayinGunSayisi; i++) {
      const tarihStr = `${yil}-${(ay + 1).toString().padStart(2, '0')}-${i.toString().padStart(2, '0')}`;
      const tamamlananlar = this.habitsService.habits().filter(h => h.tamamlananGunler.includes(tarihStr));
      
      gunler.push({
        gun: i,
        tarih: tarihStr,
        miktar: tamamlananlar.length,
        tamamlananAliskanliklar: tamamlananlar.map(h => h.ad)
      });
    }
    return { ayAdi, gunler };
  });

  grafikAyarlariPasta: ChartOptions<'pie'> = {
  responsive: true,
  maintainAspectRatio: false, // <--- BU ÇOK ÖNEMLİ, grafik kapsayıcıya yayılır
  plugins: {
    legend: {
      position: 'bottom',
    }
  }
};

  kategoriPastaGrafikVerisi = computed(() => {
  const habits = this.habitsService.habits();
  const kategoriler = ['Eğitim', 'Spor', 'Sağlık', 'Finans', 'Diğer'];
  const data = kategoriler.map(kat => habits.filter(h => h.kategori === kat).length);

  return {
    labels: kategoriler,
    datasets: [{ data: data, backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF'] }]
  };
});


}