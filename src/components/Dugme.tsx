import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { bosluk, renk, yaricap } from "@/theme";

type Props = {
  yazi: string;
  basildi: () => void;
  ikincil?: boolean;
  pasif?: boolean;
  yukleniyor?: boolean;
};

// Ortak düğme: birincil (lacivert) ya da ikincil (açık mavi); pasifken ve yüklenirken basılamaz.
export function Dugme({ yazi, basildi, ikincil, pasif, yukleniyor }: Props) {
  const kapali = pasif || yukleniyor;
  return (
    <Pressable
      onPress={basildi}
      disabled={kapali}
      style={({ pressed }) => [styles.dugme, ikincil && styles.ikincil, kapali && styles.kapali, pressed && { opacity: 0.8 }]}
    >
      {yukleniyor ? (
        <ActivityIndicator color={ikincil ? renk.birincil : "#fff"} />
      ) : (
        <Text style={[styles.yazi, ikincil && { color: renk.birincil }]}>{yazi}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  dugme: {
    backgroundColor: renk.birincil,
    borderRadius: yaricap.md,
    paddingVertical: bosluk.lg,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 54,
  },
  ikincil: { backgroundColor: renk.cipArkaplan },
  kapali: { opacity: 0.5 },
  yazi: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
