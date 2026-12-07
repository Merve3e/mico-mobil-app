import { Redirect, Stack } from "expo-router";
import { useOturum } from "@/context/OturumContext";

// Tekne sahibi akışının kökü: yetki kontrolü burada, alt çubuk (sekmeler) ve
// ayrıntı ekranları (hizmet, abonelik) bunun içinde.
export default function MusteriDuzeni() {
  const { rol } = useOturum();
  if (rol !== "Customer") return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
