export interface Achievement {
  id: string;
  baslik: string;
  aciklama: string;
  ikon: string;
  hedefSayi: number;
  tip: 'seri' | 'toplam' | 'kategori';
}

export interface AchievementDurum extends Achievement {
  mevcutSayi: number;
  kazanildi: boolean;
  yuzde: number;
}