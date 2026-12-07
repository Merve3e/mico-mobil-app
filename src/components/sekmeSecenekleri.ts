import { renk } from "@/theme";

// Müşteri ve usta alt çubuklarının ortak görünümü.
export const sekmeSecenekleri = {
  headerShown: false,
  tabBarActiveTintColor: renk.birincil,
  tabBarInactiveTintColor: renk.metinSoluk,
  tabBarStyle: { backgroundColor: renk.kart, borderTopColor: renk.kenarlik, height: 72, paddingTop: 6 },
  tabBarLabelStyle: { fontSize: 11, fontWeight: "600" as const },
};
