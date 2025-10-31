import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Home",
        }}
      />
      <Stack.Screen
        name="pokemonDetails/[name]"
        options={{
          title: "Detail",
          headerBackButtonDisplayMode: "minimal",
          // presentation: "modal"
        }}
      />
    </Stack>
  );
}
