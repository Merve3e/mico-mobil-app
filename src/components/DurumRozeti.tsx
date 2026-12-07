import { StyleSheet, Text } from "react-native";
import type { TalepDurumu } from "@/lib/api/tipler";
import { durumEtiketi, durumRengi } from "@/lib/talepDurumu";
import { bosluk, yaricap } from "@/theme";

// Talep durumunu renkli küçük etiket olarak gösterir.
export function DurumRozeti({ durum }: { durum: TalepDurumu }) {
  const renk = durumRengi[durum];
  return <Text style={[styles.rozet, { color: renk, borderColor: renk }]}>{durumEtiketi[durum]}</Text>;
}

const styles = StyleSheet.create({
  rozet: {
    alignSelf: "flex-start",
    fontSize: 12,
    fontWeight: "700",
    borderWidth: 1,
    borderRadius: yaricap.tam,
    paddingHorizontal: bosluk.sm + 2,
    paddingVertical: 3,
    overflow: "hidden",
  },
});
