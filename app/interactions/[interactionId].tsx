import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams } from "expo-router";
import { createThemedStyles } from "@/context/ThemeContext";

export default function InteractionDetailPage() {
    const styles = useStyles();
    const { interactionId } = useLocalSearchParams<{ interactionId: string }>();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Etkileşim Detayı</Text>
                <Text style={styles.subtitle}>Seçilen etkileşim ID: {interactionId}</Text>
            </View>
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
    },
    title: {
        color: colors.textPrimary,
        fontSize: 22,
        fontWeight: "700",
        marginBottom: 8,
    },
    subtitle: {
        color: colors.textMuted,
        fontSize: 14,
    },
}));
