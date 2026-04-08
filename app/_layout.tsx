import { Stack } from "expo-router";


export default function RootLayout() {
    return (
        <Stack screenOptions={{ headerShown: false }} >
            <Stack.Screen name="login" />
            <Stack.Screen name="event/[id]" />
            <Stack.Screen name="(tabs)" />
        </Stack>
    );
}