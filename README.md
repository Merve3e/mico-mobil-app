# Miço Usta Mobil

İstanbul Gedik Üniversitesi · MFK420 Mezuniyet Projesi. [micousta.com](https://micousta.com)'daki tekne bakım ve
teknik servis hizmetinin mobil uygulaması (React Native + Expo, TypeScript). Yeni backend yazılmadı; uygulama mevcut canlı
API'ye bağlanır.

> Projeye yeni katılıyorsan önce **[DEVIR_TESLIM.md](DEVIR_TESLIM.md)**'yi oku: kurulum, kod haritası, kurallar ve kalan işler.

## Çalıştırma

Gerekenler: Node.js LTS, Git, telefonda **Expo Go** (güncel sürüm, SDK 58). Ayrıntılar: [EKIP_KURULUM_REHBERI.md](EKIP_KURULUM_REHBERI.md).

```bash
npm install
copy .env.example .env      # Mac/Linux: cp .env.example .env
npx expo start              # Windows PowerShell engellerse: npx.cmd expo start
```

QR kodu Expo Go ile okutun. Expo Go ilk kullanımda ücretsiz bir Expo hesabı ister (`npx expo login --browser`).

Testler ve tip kontrolü:

```bash
npm test               # birim testleri (jest): arama, tarih, para, mesafe, durum etiketleri, API istemcisi
npx tsc --noEmit       # tip kontrolü
```

## Yapı

```
src/
  app/                  Expo Router ekranları
    giris, dogrulama    Telefon + SMS koduyla giriş
    (musteri)/          Tekne sahibi akışı
      (sekmeler)/       Keşfet · Hizmetler · İşlerim · Teknelerim · Profil
      hizmet, talep, is, tekne, abonelik, marinalar, tarif-et
    (usta)/             Usta akışı
      (sekmeler)/       Takvim · İşlerim · Profil
      is/               İş detayı: kabul, teklif, başlat, günlük, tamamla
    bildirimler         Bildirim kutusu (iki akış)
  components/           Ortak bileşenler
  context/              Oturum (rol, token)
  lib/api/              Canlı API istemcisi ve uç çağrıları
  lib/                  Yardımcılar (tarih, para, konum, durum etiketleri)
  theme/                Renk, boşluk, yazı
```

## Özellikler

| Alan | Durum |
|---|---|
| Giriş (telefon + SMS), güvenli oturum, otomatik token yenileme | Hazır |
| Hizmet kataloğu: arama, kategori süzgeci, detay | Hazır |
| Abonelik paketleri (liste, detay) | Hazır (başvuru web'de) |
| Teknelerim: ekleme, düzenleme, silme, fotoğraf | Hazır |
| Keşif talebi (tekne, marina, gün, açıklama, fotoğraf) | Hazır (ücretsiz keşifte) |
| Müşteri İşlerim, iş detayı, fotoğraflı süreç, teklif reddi | Hazır |
| Usta: işler, takvim, atama kabul/red, teklif, başlat, günlük, tamamla | Hazır |
| Profil, bildirim tercihleri, bildirim kutusu | Hazır |
| Marinalar: liste, harita, bana yakın | Hazır |
| "Sorunu tarif edin": yapay zekâ kategori önerisi | Hazır |
| Kart ödemesi / teklif onayı | Backend'de kart ödemeleri kapalı |
| Google ile giriş, push bildirim, canlı mesajlaşma | Yok (bkz. aşağıdaki notlar) |

## Notlar

- **API adresi** `.env` içindeki `EXPO_PUBLIC_API_URL`. Canlı sisteme yazılan her kayıt (tekne, talep, profil) gerçektir;
  denerken belli bir deneme adı kullanın ve mümkünse silin.
- **Önizleme modu:** Giriş ekranının altındaki "çevrimdışı önizleme" düğmeleri canlıya bağlanmadan ekranları gezdirir
  (yalnız geliştirme derlemesinde görünür).
- **Demo fiyat:** `.env` içinde `EXPO_PUBLIC_DEMO_KESIF_BEDELI` doluysa keşif bedeli yalnız ekranda o tutarla gösterilir,
  gerçek tahsilat değişmez ve detayda "Demo fiyatı" notu çıkar.
- **Eksikler:** Google girişi için Google Cloud OAuth istemci kimlikleri, push bildirim için backend'de cihaz jetonu ucu
  ve canlı mesajlaşma için backend desteği gerekir; bunlar mobil tarafta tek başına yapılamaz.
- Çalışma düzeni: `main`'e doğrudan değil, `feature/…` dalı ve pull request ile.
