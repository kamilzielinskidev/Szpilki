import { Stack } from "expo-router";
import { useUnistyles } from "react-native-unistyles";

export default function Layout() {
  const { rt } = useUnistyles();

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {
          marginTop: rt.insets.top,
          backgroundColor: "transparent",
        },
      }}
    />
  );
}
