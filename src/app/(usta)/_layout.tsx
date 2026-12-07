import { Redirect, Stack } from "expo-router";
import { useOturum } from "@/context/OturumContext";

// Usta akışının kökü: yetki kontrolü burada, alt çubuk (sekmeler) ve iş detayı bunun içinde.
export default function UstaDuzeni() {
  const { rol } = useOturum();
  if (rol !== "Technician") return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
