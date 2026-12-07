import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { bosluk, renk, yaricap } from "@/theme";

type Props = TextInputProps & { etiket: string };

// Etiketli metin girişi (telefon, kod, ad soyad...).
export function MetinGirdisi({ etiket, style, ...diger }: Props) {
  return (
    <View style={styles.kap}>
      <Text style={styles.etiket}>{etiket}</Text>
      <TextInput
        placeholderTextColor={renk.metinSoluk}
        autoCorrect={false}
        style={[styles.girdi, style]}
        {...diger}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  kap: { gap: bosluk.xs + 2 },
  etiket: { fontSize: 12, fontWeight: "700", letterSpacing: 1, color: renk.metinSoluk, textTransform: "uppercase" },
  girdi: {
    backgroundColor: renk.kart,
    borderColor: renk.kenarlik,
    borderWidth: 1,
    borderRadius: yaricap.md,
    paddingHorizontal: bosluk.lg,
    height: 52,
    fontSize: 17,
    color: renk.metin,
  },
});
