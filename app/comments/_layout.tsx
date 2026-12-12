import { Stack } from "expo-router";
import { useTranslation } from "react-i18next";
import PageHeader from "@/components/PageHeader";
import { useThemeColors } from "@/context/ThemeContext";

export default function CommentsLayout() {
    const colors = useThemeColors();
    const { t } = useTranslation();

    return (
        <Stack
            screenOptions={{
                headerShown: true,
                header: (props) => <PageHeader {...props} />,
                contentStyle: { backgroundColor: colors.background },
                animation: "slide_from_right",
            }}>
            <Stack.Screen name="[type]/[id]" />
            <Stack.Screen
                name="[commentId]"
                options={{
                    title: t("comments.threadTitle", "Tartışma"),
                }}
            />
        </Stack>
    );
}
