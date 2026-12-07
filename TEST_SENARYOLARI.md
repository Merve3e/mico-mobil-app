# Uçtan uca test senaryoları

Başarı kriteri: keşif → teklif → onay → hizmet → rapor akışı en az 20 senaryoda hatasız tamamlanmalı. Aşağıdaki liste
bu akışı ve çevresini kapsar. Her senaryonun yanına sonucu (✅ geçti / ❌ kaldı) ve tarihi yazın.

> ⚠️ Canlı sisteme gerçek kayıt yazar. Deneme kayıtlarına "TEST" adı verin, işiniz bitince silin. Teklif onayı kart
> ödemesi gerektirir ve kart ödemeleri kapalıyken yapılamaz; bu senaryolar "ödeme açıkken" işaretlidir.

| # | Rol | Senaryo | Beklenen sonuç | Sonuç |
|---|---|---|---|---|
| 1 | Müşteri | Telefon numarasıyla kod isteyip girişi doğrula | Müşteri akışı (Keşfet) açılır | |
| 2 | Müşteri | Hatalı kod gir | Anlaşılır hata mesajı, giriş olmaz | |
| 3 | Müşteri | Uygulamayı kapatıp yeniden aç | Yeniden giriş istenmez, oturum geri gelir | |
| 4 | Müşteri | Keşfet'te bir kategoriye bas | Hizmetler o kategori seçili açılır | |
| 5 | Müşteri | Hizmetlerde "dümen" ara | Dümen hizmeti listelenir (Türkçe karakter olmadan da) | |
| 6 | Müşteri | Bir hizmetin detayını aç | Açıklama, kapsam, süre, keşif bedeli görünür | |
| 7 | Müşteri | Tekne ekle (fotoğraflı) | Teknelerim'de görünür, fotoğraf küçük resimde çıkar | |
| 8 | Müşteri | Tekneyi düzenle, birincil yap | Değişiklik kaydedilir, fotoğraf korunur | |
| 9 | Müşteri | Tekne yokken talep oluşturmayı dene | "Önce tekne tanımlayın" yönlendirmesi | |
| 10 | Müşteri | Keşif talebi oluştur (fotoğraf + açıklama) | "Talebiniz alındı", İşlerim > Aktif'te görünür | |
| 11 | Müşteri | "Sorunu tarif edin" ile kategori öner | Öneri listesi gelir, öneriye basınca talep formu açılır | |
| 12 | Müşteri | Profilde ad ve bildirim tercihini değiştir | "Kaydedildi", yeniden açınca kalıcı | |
| 13 | Müşteri | Marinalarda "Bana yakın" dene | Yakından uzağa sıralı, km görünür | |
| 14 | Usta | Usta hesabıyla giriş | Usta akışı (İşlerim) açılır | |
| 15 | Usta | Atanan işi kabul et | İş "kabul bekliyor" etiketinden çıkar | |
| 16 | Usta | Keşif sonrası fiyat teklifi ver (fotoğraflı) | Durum "Teklif verildi", müşteride teklif görünür | |
| 17 | Müşteri | Gelen teklifi reddet (neden yaz) | Durum "İptal edildi", neden süreçte görünür | |
| 18 | Müşteri | Teklifi onayla (ödeme açıkken) | Durum "Onaylandı" | |
| 19 | Usta | Onaylı işi başlat, ilerleme notu + fotoğraf ekle | Müşteride 5 saniye içinde süreçte görünür | |
| 20 | Usta | İşi tamamla (servis raporu ile) | Durum "Tamamlandı", müşteri geçmişte görür | |
| 21 | İkisi | Bildirim kutusu ve zil rozeti | Yeni gelişmede rozet artar, okununca azalır | |
| 22 | Müşteri | Hizmet listesini internet kapalıyken aç | "Yüklenemedi" ve "Tekrar dene" | |

## Kullanılabilirlik testi (SUS)

Hedef: 10 test kullanıcısının en az %80'i ana görevi (tekne ekle → keşif talebi oluştur → işi takip et) yardımsız
tamamlamalı; SUS puanı en az 70.

1. Görev: "Teknenizi ekleyin ve elektrik arızası için keşif talebi oluşturun." Süreyi ve takılma noktalarını not edin.
2. Görev bitince SUS anketinin 10 maddesini doldurtun (1-5 puan).
3. SUS puanı: tek maddeler için (puan − 1), çift maddeler için (5 − puan) toplanır, toplam 2,5 ile çarpılır.
