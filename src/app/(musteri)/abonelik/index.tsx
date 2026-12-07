import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ekran } from "@/components/Ekran";
import { GeriBasligi } from "@/components/GeriBasligi";
import { VeriDurumu } from "@/components/VeriDurumu";
import { paketleriGetir } from "@/lib/api/katalog";
import { faturaDonemiYaz } from "@/lib/metin";
import { useVeri } from "@/lib/useVeri";
import { bosluk, renk, yaricap, yazi } from "@/theme";

// Abonelik paketleri (GET /api/subscription-plans, herkese açık).
export default function AbonelikPaketleri() {
  const router = useRouter();
  const paketler = useVeri(paketleriGetir);

  return (
    <Ekran>
      <GeriBasligi baslik="Abonelik paketleri" />
      <Text style={yazi.soluk}>Teknenizin düzenli bakımı tek pakette. Paketli hizmetlerde keşif için bedel alınmaz.</Text>
      <VeriDurumu yukleniyor={paketler.yukleniyor} hata={paketler.hata} yenile={paketler.yenile} />

      {(paketler.veri ?? []).map((p) => (
        <Pressable
          key={p.id}
          style={({ pressed }) => [styles.kart, p.isHighlighted && styles.vurgulu, pressed && { opacity: 0.7 }]}
          onPress={() => router.push({ pathname: "/(musteri)/abonelik/[slug]", params: { slug: p.slug } })}
        >
          <View style={styles.baslikSatiri}>
            <Text style={[yazi.altBaslik, styles.ad]}>{p.name}</Text>
            <Text style={styles.donem}>{faturaDonemiYaz(p.billingCycle)}</Text>
          </View>
          <Text style={yazi.soluk}>{p.summary}</Text>
          {p.features.slice(0, 3).map((o) => (
            <View key={o} style={styles.ozellik}>
              <MaterialCommunityIcons name="check" size={18} color={renk.basari} />
              <Text style={[yazi.govde, styles.ozellikYazi]}>{o}</Text>
            </View>
          ))}
          {p.features.length > 3 ? <Text style={styles.devami}>+{p.features.length - 3} özellik daha</Text> : null}
        </Pressable>
      ))}
    </Ekran>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: renk.kart,
    borderRadius: yaricap.md,
    borderWidth: 1,
    borderColor: renk.kenarlik,
    padding: bosluk.lg,
    gap: bosluk.sm,
  },
  vurgulu: { borderColor: renk.birincil, borderWidth: 2 },
  baslikSatiri: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  ad: { flex: 1 },
  donem: {
    fontSize: 12,
    fontWeight: "700",
    color: renk.birincil,
    backgroundColor: renk.cipArkaplan,
    paddingHorizontal: bosluk.sm + 2,
    paddingVertical: 3,
    borderRadius: yaricap.tam,
    overflow: "hidden",
  },
  ozellik: { flexDirection: "row", gap: bosluk.sm, alignItems: "center" },
  ozellikYazi: { flex: 1 },
  devami: { fontSize: 13, fontWeight: "700", color: renk.birincil },
});
