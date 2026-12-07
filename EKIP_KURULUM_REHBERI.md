# Ekip Kurulum Rehberi

Herkesin bilgisayarına ve telefonuna kurması gerekenler. Docker, .NET ve PostgreSQL **gerekmez**:
backend canlıda çalışıyor ve mobil uygulama ona bağlanıyor.

## Bilgisayar (herkes)

| Araç | Ne için | Not |
|---|---|---|
| Node.js LTS | Expo ve npm | nodejs.org, LTS sürümü |
| Git | Sürüm kontrolü | git-scm.com |
| VS Code | Kod editörü | Önerilen eklenti: ESLint, Expo Tools |
| GitHub hesabı | Depo ve PR | Depoya davet edilmeli |

## Telefon (herkes)
- **Expo Go** uygulaması (App Store / Google Play). Uygulama bununla test edilir.
- Telefon ve bilgisayar aynı Wi-Fi'de olmalı.

## Role göre ek
- **Fatma Merve:** Figma (tasarım), Postman (ödeme/bildirim API denemesi)
- **Yağız:** Postman (`docs/postman/MicoUsta.postman_collection.json` içe aktarılır)
- **Taylan:** Ek bir şey yok

## İlk çalıştırma
```bash
git clone https://github.com/MicoUsta/mico-mobil-app.git
cd mico-mobil-app
npm install
copy .env.example .env
npx.cmd expo start
```
Çıkan QR kodu Expo Go ile okutun.

Notlar:
- `copy` Windows içindir; Mac/Linux'ta `cp .env.example .env` yazın.
- Windows PowerShell `npx` komutunu engellerse `npx.cmd` kullanın (yukarıdaki gibi).
- Expo Go, projeyi açmak için ücretsiz bir Expo hesabı ister: expo.dev'de hesap açın, telefonda Expo Go'ya ve bilgisayarda `npx.cmd expo login --browser` ile giriş yapın.
- Giriş ekranının altındaki "çevrimdışı önizleme" düğmeleri canlı sisteme bağlanmadan ekranları gezmenizi sağlar. Telefon numarasıyla gerçek giriş canlı veritabanına kayıt yazar; test için ekipten onay alın.

## Gerekmeyenler
- Docker: backend'i yerelde çalıştırmıyoruz.
- Android Studio / Xcode: Expo Go ile gerek yok.
- Kendi LLM modeli: kapsam dışı (bkz. görev dağılımı belgesi).
