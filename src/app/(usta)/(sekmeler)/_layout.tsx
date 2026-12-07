import { Tabs } from "expo-router";
import { OrtaSekmeDugmesi } from "@/components/SekmeCubugu";
import { sekmeSecenekleri } from "@/components/sekmeSecenekleri";
import { sekmeSimgesi } from "@/components/sekmeSimgesi";

// Usta alt çubuğu: Takvim · İşlerim (orta) · Profil
export default function UstaSekmeleri() {
  return (
    <Tabs screenOptions={sekmeSecenekleri}>
      <Tabs.Screen name="takvim" options={{ title: "Takvim", tabBarIcon: sekmeSimgesi("calendar-month-outline") }} />
      <Tabs.Screen name="islerim" options={{ title: "İşlerim", tabBarButton: OrtaSekmeDugmesi }} />
      <Tabs.Screen name="profil" options={{ title: "Profil", tabBarIcon: sekmeSimgesi("account-outline") }} />
    </Tabs>
  );
}
