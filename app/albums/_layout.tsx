import { Stack } from "expo-router";
import PageHeader from "@/components/PageHeader";
import { useThemeColors } from "@/context/ThemeContext";

export default function AlbumsLayout() {
    const colors = useThemeColors();

    return (
        <Stack
            screenOptions={{
                headerShown: true,
                header: (props) => <PageHeader {...props} />,
                contentStyle: { backgroundColor: colors.background },
                animation: "slide_from_right",
            }}
        >
            <Stack.Screen name="[albumId]" options={{ title: "Albüm" }} />
        </Stack>
    );
}
