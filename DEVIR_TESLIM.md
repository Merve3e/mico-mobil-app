# Devir Teslim: Buradan Başla

Miço Usta Mobil projesine devam edecek ekip arkadaşları için giriş belgesi. Önce bunu oku, ayrıntılar için aşağıdaki
belgelere geç. Bu belge diğerlerini tekrar etmez, yalnızca yol gösterir.

## 1. Proje ne, nerede duruyor?

- **Ne:** micousta.com'daki tekne bakım ve teknik servis hizmetinin mobil uygulaması. React Native + Expo (SDK 58), TypeScript.
- **Backend:** Yazmıyoruz. Uygulama mevcut canlı Miço Usta API'sine bağlanıyor (.NET 10 + PostgreSQL, Google Cloud Run,
  europe-west3). Kendi backend'imizi kurma fikri var ama danışmana sorulana kadar **beklemede**.
- **Durum (25.11.2026):**
  - Müşteri ve usta akışlarının ekranları canlı API'ye bağlı.
  - 37 birim testi geçiyor, tip kontrolü (`tsc`) temiz.
  - Hazır olan / olmayan özelliklerin tablosu: [README.md → Özellikler](README.md#özellikler).

## 2. 15 dakikada kurulum

1. Kurulumu yap: Node.js LTS, Git, telefonda **Expo Go** (bkz. [EKIP_KURULUM_REHBERI.md](EKIP_KURULUM_REHBERI.md)).
2. Depoyu klonla ve bağımlılıkları kur:
   ```bash
   git clone https://github.com/MicoUsta/mico-mobil-app.git
   cd mico-mobil-app
   npm install
   copy .env.example .env
   npx.cmd expo start
   ```
3. QR kodu Expo Go ile okut. Telefon ve bilgisayar aynı ağda olmalı. Açılmazsa `npx.cmd expo start --tunnel` dene.
4. Expo Go ilk açılışta ücretsiz bir Expo hesabı ister: `npx.cmd expo login --browser`.
5. Kontrol: `npm test` (37 test geçmeli) ve `npx.cmd tsc --noEmit` (hata vermemeli).

**Windows notları:**
- PowerShell `npx` komutunu engellerse `npx.cmd` kullan.
- npm bağımlılık çakışmasında `-- --legacy-peer-deps` ekle.
- JSON dosyalarını PowerShell `Set-Content` ile yazma. BOM ekliyor ve Expo'yu bozuyor.

**`.env`:** Depoda yok, `.env.example` var. API adresi örnek dosyada hazır. Demo fiyat bayrağı
(`EXPO_PUBLIC_DEMO_KESIF_BEDELI`) yalnız sunumlarda açılır, yayın sürümünde boş kalır.

## 3. Kod haritası

| Klasör | İçerik |
|---|---|
| `src/app/` | Ekranlar (Expo Router, dosya = rota). `(musteri)/` ve `(usta)/` rol grupları, her birinde `(sekmeler)/` alt çubuk. |
| `src/lib/api/` | Sunucuyla konuşan tek katman. `client.ts` (zarf açma, 401 yenileme), `jetonYonetici.ts` (token), uç dosyaları, `tipler.ts`. |
| `src/lib/` | Yardımcılar: tarih, para, mesafe, konum, durum etiketleri, `useVeri` kancası. |
| `src/components/` | Ortak bileşenler (Ekran, Dugme, TalepKarti, TakvimEkrani, karne bölümleri...). |
| `src/context/` | `OturumContext`: oturum, rol, giriş/çıkış. |
| `src/theme/` | Renk, boşluk, yazı. |

Kodun genel işleyişini anlatan yazı: [docs/KOD_ANLATIMI.md](docs/KOD_ANLATIMI.md).

Yeni bir ekran eklerken:
- Veriyi `useVeri` ile çek.
- Sunucu çağrısını `src/lib/api/` altına koy, ekrandan doğrudan `fetch` yapma.
- Yükleme/hata için `VeriDurumu` bileşenini kullan.

## 4. Çalışma kuralları

- **Dal ve PR:** Her iş için dal aç (`feature/…`, `bugfix/…`, `chore/…`), PR ile `main`'e birleştir. `main`'e doğrudan push yok.
- **Ortak dosyalar:** `src/lib/api/` ve `src/theme/` değişiklikleri Yağız'la konuşularak yapılır.
- **Canlı veri gerçektir:** Uygulamada oluşturduğun tekne, talep ve profil kayıtları canlı veritabanına yazılır.
  - Deneme kayıtlarına "TEST" adını ver ve işin bitince sil.
  - Gerçek müşteri ve usta verilerine dokunma.
- **Gizli bilgi paylaşma:** `.env`, SMS kodu ve token'lar commit'e, ekran görüntüsüne ya da gruba konmaz.
- **Commit:** Commit mesajı Türkçe ve kısa olur (`feat: …`, `fix: …`, `docs: …`). Push'tan önce `npm test` ve `tsc` çalıştırılır.
- **Referans backend deposu** (`MicoUsta/micousta`) yalnız okunur. Ona push yapılmaz, çünkü her push canlıya otomatik deploy tetikler.

## 5. Kalan işler

Dağılım [GOREV_DAGILIMI.md](GOREV_DAGILIMI.md)'deki sorumluluk alanlarına göre yapıldı. Ekip içinde değiştirilebilir.

### Taylan Polat Bulut (mobil arayüz)
- [ ] Usta akışını canlıda uçtan uca dene: atama kabul → teklif → başlat → fotoğraflı günlük → tamamla. Bunun için bir test
      ustası hesabı ve atanmış iş gerekir. Hatalar için issue aç veya düzelt.
- [ ] Uygulama simgesi ve açılış ekranı (`app.json`, `assets/`).
- [ ] Ekranları Figma prototipiyle karşılaştırıp görsel farkları düzelt (Fatma ile birlikte).
- [ ] Boş durum ve hata metinlerini gözden geçir.

### Fatma Merve Şengün (tasarım, bildirim, ödeme, doküman)
- [ ] Figma prototipinin linkini ve ekran görüntülerini depoya ekle (`docs/tasarim/`).
- [ ] KVKK / aydınlatma metni, ardından uygulamada profil altında gösterilmesi.
- [ ] Ödeme ekranlarının tasarımı. Backend'de kart ödemesi şu an kapalı, o yüzden önce tasarım hazırlanır.
- [ ] Tez raporunun kendi bölümleri ve kaynakça. Yağız'ın bölümleri [docs/TEZ_TASLAGI.md](docs/TEZ_TASLAGI.md)'de.
- [ ] Kullanıcı testi (SUS) organizasyonu: katılımcı bulma ve anket.

### Yağız Sarıca (API entegrasyonu, test)
- [ ] [TEST_SENARYOLARI.md](TEST_SENARYOLARI.md)'deki 22 senaryoyu koştur, sonuçları kaydet.
- [ ] SUS sonuçlarını hesapla, tez taslağındaki `[…]` yerlerini doldur.
- [ ] Kart ödemesi ve teklif onayı: backend açınca entegrasyon.
- [ ] Google ile giriş (OAuth istemci kimliği gerekir).
- [ ] Kendi backend kararı: danışmana sorulacak.

### İsteğe bağlı geliştirmeler
- Servis raporu için yapay zekâ taslağı ve sesli not (usta tarafı).
- Abonelik başvurusunu mobilden yapma (şu an web'de).
- TestFlight ile iPhone'a dağıtım (Apple geliştirici hesabı gerekir).

## 6. Bilinen sorunlar ve sınırlar

- **Kart ödemesi / teklif onayı:** Backend'de kart ödemeleri kapalı (`cardPaymentsEnabled: false`), mobilde tamamlanamıyor.
- **Keşif bedeli 0:** Canlıda keşif ücretsiz, ekranda "Ücretsiz" yazıyor. Sunum için demo fiyat bayrağı var.
- **Türkçe karakterli arama:** Canlı API'de sonuç vermediği için arama cihazda yapılıyor.
- **Web'de açınca:** Harita, Keychain ve konum telefondaki gibi çalışmaz. Asıl test her zaman telefonda.
- **Önizleme modu:** Giriş ekranındaki "çevrimdışı önizleme" canlıya bağlanmaz. Bu modda takvim ve işler yüklenmez.
- **Yok:** push bildirim, canlı mesajlaşma, Google girişi.

## 7. Belgeler

| Belge | Ne için |
|---|---|
| [README.md](README.md) | Proje özeti, çalıştırma, özellik tablosu |
| [EKIP_KURULUM_REHBERI.md](EKIP_KURULUM_REHBERI.md) | Bilgisayar ve telefon kurulumu |
| [GOREV_DAGILIMI.md](GOREV_DAGILIMI.md) | Kişi bazlı sorumluluk ve 14 haftalık plan |
| [TEST_SENARYOLARI.md](TEST_SENARYOLARI.md) | 22 uçtan uca senaryo ve SUS anketi |
| [docs/KOD_ANLATIMI.md](docs/KOD_ANLATIMI.md) | Kodun işleyişi (sunum anlatımı) |
| [docs/TEZ_TASLAGI.md](docs/TEZ_TASLAGI.md) | Tez taslağı (mimari, entegrasyon, test, yöntem) |
| [docs/TEKNOLOJI_OZETI.pdf](docs/TEKNOLOJI_OZETI.pdf) | Hangi araç, nerede, niye (tablo) |

## 8. Takılırsan

- Kurulum veya Expo sorunu: önce bu belgedeki Windows notlarına bak, sonra gruba yaz.
- API'nin bir alanı ne döndürüyor diye merak edersen `src/lib/api/tipler.ts`'e bak.
- Karar gerektiren konular (kapsam, backend, ödeme): ekip toplantısında konuşulur, danışmana Yağız iletir.
