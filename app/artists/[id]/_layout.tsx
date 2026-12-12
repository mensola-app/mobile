import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import PageHeader from "@/components/PageHeader";
import { useTheme } from "@/context/ThemeContext";

export default function ArtistLayout() {
    const { colors, isDark } = useTheme();

    return (
        <>
            <StatusBar style={isDark ? "light" : "dark"} />
            <Stack
                screenOptions={{
                    headerShown: true,
                    header: (props) => <PageHeader {...props} />,
                    contentStyle: { backgroundColor: colors.background },
                    animation: "slide_from_right",
                }}>
                <Stack.Screen name="index" />
                <Stack.Screen name="discography" />
            </Stack>
        </>
    );
}
