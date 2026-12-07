import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { TalepOzeti } from "@/lib/api/tipler";
import { paraYaz } from "@/lib/metin";
import { gunYaz } from "@/lib/tarih";
import { bosluk, renk, yaricap, yazi } from "@/theme";
import { DurumRozeti } from "./DurumRozeti";

// İşlerim listesindeki talep kartı: hizmet, kod, durum, tekne/marina, randevu günü, usta, teklif.
export function TalepKarti({ talep, basildi }: { talep: TalepOzeti; basildi: () => void }) {
  const yer = [talep.boatNameSnapshot, talep.marinaNameSnapshot].filter(Boolean).join(" · ");
  return (
    <Pressable onPress={basildi} style={({ pressed }) => [styles.kart, pressed && { opacity: 0.7 }]}>
      <View style={styles.ust}>
        <Text style={[yazi.altBaslik, { flex: 1 }]}>{talep.serviceNameSnapshot}</Text>
        <DurumRozeti durum={talep.status} />
      </View>
      <Text style={yazi.soluk}>{talep.code}</Text>
      {talep.assignmentPendingUntil ? <Text style={styles.bekliyor}>Kabulünüzü bekliyor</Text> : null}
      {yer ? (
        <View style={styles.satir}>
          <MaterialCommunityIcons name="sail-boat" size={16} color={renk.metinSoluk} />
          <Text style={yazi.soluk}>{yer}</Text>
        </View>
      ) : null}
      <View style={styles.satir}>
        <MaterialCommunityIcons name="calendar-outline" size={16} color={renk.metinSoluk} />
        <Text style={yazi.soluk}>{gunYaz(talep.appointmentDate)}</Text>
      </View>
      {talep.assignedTechnicianName ? (
        <View style={styles.satir}>
          <MaterialCommunityIcons name="account-outline" size={16} color={renk.metinSoluk} />
          <Text style={yazi.soluk}>{talep.assignedTechnicianName}</Text>
        </View>
      ) : null}
      {talep.quotedTotalAmount !== null ? <Text style={styles.teklif}>Teklif: {paraYaz(talep.quotedTotalAmount)}</Text> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: renk.kart,
    borderRadius: yaricap.md,
    borderWidth: 1,
    borderColor: renk.kenarlik,
    padding: bosluk.lg,
    gap: bosluk.xs + 2,
  },
  ust: { flexDirection: "row", alignItems: "flex-start", gap: bosluk.sm },
  satir: { flexDirection: "row", alignItems: "center", gap: bosluk.sm },
  teklif: { marginTop: bosluk.xs, fontSize: 16, fontWeight: "800", color: renk.metin },
  bekliyor: { fontSize: 13, fontWeight: "700", color: renk.vurgu },
});
