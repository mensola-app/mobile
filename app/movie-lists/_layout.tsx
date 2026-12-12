import { Stack } from "expo-router";
import PageHeader from "@/components/PageHeader";
import { useThemeColors } from "@/context/ThemeContext";

export default function MovieListsLayout() {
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
            <Stack.Screen name="[listId]" options={{ title: "Film Listesi" }} />
        </Stack>
    );
}

