export interface Habit {
  id: number;
  ad: string;
  kategori: 'Eğitim' | 'Spor' | 'Sağlık' | 'Finans' | 'Diğer';
  aciklama?: string;
  siklik: 'günlük' | 'haftalık';
  hedef?: string;
  renk?: string;
  tamamlananGunler: string[];
  aktif: boolean;
  eklenmeTarihi: string;
}