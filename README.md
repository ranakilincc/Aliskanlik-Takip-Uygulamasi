## Alışkanlık Takip Uygulaması

Angular ile geliştirilmiş, localStorage tabanlı ve oyunlaştırma (gamification) odaklı alışkanlık takip uygulaması.

##  Kurulum

```bash
npm install
ng serve

## Uygulama 

http://localhost:4200 adresinde çalışır.

## Mimari

-Feature-based mimari kullanılmıştır:

-core/ → StorageService, Guard, Models

-shared/ → Reusable bileşenler (ConfirmDialog vb.), Pipe, Directive, Validator

-features/habits/ → Alışkanlık sayfaları, servis ve arayüzler (UI)


##Özellikler

-Açık ve Koyu Mod (Dark/Light Theme) desteği

-Alışkanlık ekleme, düzenleme, silme (CRUD)

-Özel onay pencereleri ile güvenli silme işlemi

-Günlük işaretleme ve seri (streak) takibi

-Filtreleme (bugün yapılan / yapılmayan, kategori) ve sıralama

-Aktivite takvimi (Heatmap)

-İstatistik kartları ve pasta grafik ile görselleştirme

-Oyunlaştırma: Seviye sistemi ve kilit açılabilir Başarılar (Achievements)

-localStorage ile kalıcı veri saklama


## Teknik Detaylar

-Custom Pipe: Streak Pipe → seri sayısını "X gün" formatına çevirir (habit-card içinde kullanılır)
-Custom Directive: Highlight Directive → alışkanlık kartına sol kenar rengi uygular (habit-card içinde kullanılır)
-Custom Validator: noWhitespaceValidator → form alanına sadece boşluk girilmesini engeller (habits-form içinde kullanılır) 
-Route Guard: unsavedChangesGuard → formdan kaydetmeden çıkışta uyarı gösterir
-Reusable Component: ConfirmDialogComponent → Angular Material ile özelleştirilmiş, tema uyumlu dinamik onay penceresi


## Ekran Görüntüleri

### Ana Sayfa 
![Ana Sayfa Ekranı 1](screenshots/anasayfa1.png)
![Ana Sayfa Ekranı 2](screenshots/anasayfa2.png)
![Ana Sayfa Ekranı 3](screenshots/acik-koyumod.png)

### Yeni Alışkanlık Ekleme Formu
![Form Ekranı](screenshots/form.png)

### Başarılar ve Oyunlaştırma
![Başarılar Ekranı](screenshots/basarilarim.png)



## Kullanılan Teknolojiler
-Angular 17+

-Angular Material (UI Bileşenleri)

-Chart.js & ng2-charts (Grafik ve İstatistikler)

-RxJS (Reaktif Programlama ve State Yönetimi)

-TypeScript

-SCSS (BEM metodolojisi ve dinamik tema yönetimi)
