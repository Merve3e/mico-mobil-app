import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { OturumSaglayici } from "@/context/OturumContext";

export default function KokDuzen() {
  return (
    <OturumSaglayici>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }} />
    </OturumSaglayici>
  );
}
