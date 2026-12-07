import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ekran } from "@/components/Ekran";
import { GeriBasligi } from "@/components/GeriBasligi";
import { VeriDurumu } from "@/components/VeriDurumu";
import { hizmetDetayiGetir } from "@/lib/api/katalog";
import { paraYaz } from "@/lib/metin";
import { useKesifBedeli } from "@/lib/useKesifBedeli";
import { useVeri } from "@/lib/useVeri";
import { bosluk, renk, yaricap, yazi } from "@/theme";

// Hizmet detayı: açıklama, kapsam maddeleri, süre, keşif bedeli (GET /api/services/{slug}).
export default function HizmetDetayi() {
  const router = useRouter();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const getir = useCallback(() => hizmetDetayiGetir(slug), [slug]);
  const hizmet = useVeri(getir);
  const { tutar: kesifTutari, demo } = useKesifBedeli();
  const h = hizmet.veri;
  const kesifUcretsiz = kesifTutari === 0;

  return (
    <Ekran>
      <GeriBasligi baslik={h?.name ?? "Hizmet"} />
      <VeriDurumu yukleniyor={hizmet.yukleniyor} hata={hizmet.hata} yenile={hizmet.yenile} />

      {h ? (
        <>
          <View style={styles.ust}>
            <Text style={styles.kategori}>{h.categoryName}</Text>
            <Text style={yazi.baslik}>{h.name}</Text>
            <View style={styles.sure}>
              <MaterialCommunityIcons name="clock-outline" size={16} color={renk.metinSoluk} />
              <Text style={yazi.soluk}>Tahmini süre: {h.estimatedDurationLabel}</Text>
            </View>
          </View>

          <Text style={yazi.govde}>{h.description}</Text>

          {h.scopeItems.length > 0 ? (
            <View style={styles.kutu}>
              <Text style={yazi.altBaslik}>Kapsam</Text>
              {h.scopeItems.map((madde) => (
                <View key={madde} style={styles.madde}>
                  <MaterialCommunityIcons name="check-circle-outline" size={20} color={renk.basari} />
                  <Text style={[yazi.govde, styles.maddeYazi]}>{madde}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {h.sampleQuestions.length > 0 ? (
            <View style={styles.kutu}>
              <Text style={yazi.altBaslik}>Sık sorulanlar</Text>
              {h.sampleQuestions.map((s) => (
                <Text key={s} style={yazi.soluk}>
                  “{s}”
                </Text>
              ))}
            </View>
          ) : null}

          {/* Keşif bedeli sıfırsa web gibi "ücretsiz" bilgisi gösterilir. */}
          <View style={styles.kutu}>
            <Text style={yazi.altBaslik}>{kesifUcretsiz ? "Keşif" : "Keşif bedeli"}</Text>
            <Text style={styles.tutar}>
              {kesifTutari === null ? "—" : kesifUcretsiz ? "Ücretsiz" : paraYaz(kesifTutari)}
            </Text>
            {demo ? <Text style={styles.demoNotu}>Demo fiyatı: gerçek tahsilat tutarı değildir.</Text> : null}
            <Text style={yazi.soluk}>
              {kesifUcretsiz
                ? "Keşif ücretsizdir. Usta gelip yerinde inceler; yapılacak işlemler için size ayrıca teklif oluşturulur."
                : "KDV dahil, tüm hizmetlerde aynıdır. Usta yerinde inceleyip kesin fiyatı bildirir; onaylarsanız hizmet bedelini ödersiniz. Keşif bedeli hizmet bedelinden düşülmez."}
            </Text>
          </View>

          <Pressable
            style={styles.dugme}
            onPress={() =>
              router.push({
                pathname: "/(musteri)/talep/[kategoriId]",
                params: { kategoriId: h.serviceCategoryId, ad: h.categoryName },
              })
            }
          >
            <Text style={styles.dugmeYazi}>Keşif talebi oluştur</Text>
          </Pressable>
        </>
      ) : null}
    </Ekran>
  );
}

const styles = StyleSheet.create({
  ust: { gap: bosluk.xs },
  kategori: { fontSize: 12, fontWeight: "700", letterSpacing: 1, color: renk.birincil, textTransform: "uppercase" },
  sure: { flexDirection: "row", alignItems: "center", gap: bosluk.xs, marginTop: bosluk.xs },
  kutu: {
    backgroundColor: renk.kart,
    borderRadius: yaricap.md,
    borderWidth: 1,
    borderColor: renk.kenarlik,
    padding: bosluk.lg,
    gap: bosluk.md,
  },
  madde: { flexDirection: "row", gap: bosluk.sm, alignItems: "flex-start" },
  maddeYazi: { flex: 1 },
  tutar: { fontSize: 28, fontWeight: "800", color: renk.metin },
  demoNotu: { fontSize: 12, fontWeight: "700", color: renk.vurgu },
  dugme: {
    backgroundColor: renk.birincil,
    borderRadius: yaricap.md,
    paddingVertical: bosluk.lg,
    alignItems: "center",
  },
  dugmeYazi: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
