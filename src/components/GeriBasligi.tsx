import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { bosluk, renk, yazi } from "@/theme";

// Ayrıntı ekranlarının üst çubuğu: geri oku + başlık.
export function GeriBasligi({ baslik }: { baslik: string }) {
  const router = useRouter();
  return (
    <View style={styles.satir}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={styles.geri}>
        <MaterialCommunityIcons name="chevron-left" size={28} color={renk.metin} />
      </Pressable>
      <Text style={[yazi.altBaslik, styles.baslik]} numberOfLines={1}>
        {baslik}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  satir: { flexDirection: "row", alignItems: "center", gap: bosluk.sm },
  geri: { marginLeft: -bosluk.sm },
  baslik: { flex: 1 },
});
