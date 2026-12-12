import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

import PageHeader from "../../../components/PageHeader";
import { useTheme } from "@/context/ThemeContext";

export default function RootLayout() {
    const { colors, isDark } = useTheme();

    return (
        <>
            <StatusBar style={isDark ? "light" : "dark"} />
            <Stack
                screenOptions={{
                    headerShown: false,
                    contentStyle: { backgroundColor: colors.background },
                }}>
                <Stack.Screen
                    name="index"
                    options={{
                        headerShown: true,
                        headerBackVisible: false,
                        header: (props) => <PageHeader {...props} />,
                    }}
                />
                <Stack.Screen
                    name="edit"
                    options={{
                        presentation: "modal",
                        headerTitle: "Profili Düzenle",
                    }}
                />
                <Stack.Screen
                    name="[statType]"
                    options={{
                        headerShown: true,
                        header: (props) => <PageHeader {...props} />,
                        animation: "fade_from_bottom",
                    }}
                />
            </Stack>
        </>
    );
}
