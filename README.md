# 🌱 Alışkanlık Takip Uygulaması

Angular ile geliştirilmiş, localStorage tabanlı alışkanlık takip uygulaması.

## 🚀 Kurulum

```bash
npm install
ng serve
```

Uygulama `http://localhost:4200` adresinde çalışır.

## 📁 Mimari

Feature-based mimari kullanılmıştır:

- `core/` → StorageService, Guard
- `shared/` → Reusable bileşenler, Pipe, Directive, Validator
- `features/habits/` → Alışkanlık sayfaları, servis ve model

## ✨ Özellikler

- Alışkanlık ekleme, düzenleme, silme (CRUD)
- Günlük işaretleme ve seri (streak) takibi
- Filtreleme (bugün yapılan / yapılmayan) ve sıralama
- Aktivite takvimi
- İstatistik kartları ve pasta grafik
- Seviye sistemi
- localStorage ile kalıcı veri saklama

## 🔧 Teknik Detaylar

| Özellik | Kullanım |
|---|---|
| Custom Pipe | `StreakPipe` → seri sayısını "X gün" formatına çevirir (`habit-card` içinde kullanılır) |
| Custom Directive | `HighlightDirective` → alışkanlık kartına sol kenar rengi uygular (`habit-card` içinde kullanılır) |
| Custom Validator | `noWhitespaceValidator` → form alanına sadece boşluk girilmesini engeller (`habits-form` içinde kullanılır) |
| Route Guard | `unsavedChangesGuard` → formdan kaydetmeden çıkışta uyarı gösterir |

## 📸 Ekran Görüntüleri

> Ana sayfa, form ve istatistik ekran görüntüleri buraya eklenecek.

## 🛠️ Kullanılan Teknolojiler

- Angular 17+
- Angular Material
- RxJS
- TypeScript
- SCSS