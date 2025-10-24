import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#31FC53FF" },
        headerTintColor: "#585858",
        headerTitle: "Ignatius Global School",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    />
  );
}