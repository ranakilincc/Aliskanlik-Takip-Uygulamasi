export interface Habit {
  id: number;
  ad: string;
  aciklama?: string;
  siklik: 'günlük' | 'haftalık';
  hedef?: string;
  renk?: string;
  tamamlananGunler: string[];
  aktif: boolean;
  eklenmeTarihi: string;
}