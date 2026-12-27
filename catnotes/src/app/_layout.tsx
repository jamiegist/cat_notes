import { colors } from "@/ui";
import { Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Stack screenOptions={{ headerTintColor: colors.accent }}>
        <Stack.Screen name="index" options={{ title: 'Lists' }} />
        <Stack.Screen name="list/[id]" options={{ title: 'List'}} />
      </Stack>
    </GestureHandlerRootView>
  );
}