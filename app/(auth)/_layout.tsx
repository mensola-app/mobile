import { Stack } from "expo-router";
import { useThemeColors } from "@/context/ThemeContext";

export default function AuthLayout() {
    const colors = useThemeColors();

    return (
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: colors.background },
            }}>
            <Stack.Screen name="login" />
            <Stack.Screen name="signup" />
            <Stack.Screen name="forgot-password" />
            <Stack.Screen name="verify-reset-token" />
            <Stack.Screen name="reset-password" />
        </Stack>
    );
}
