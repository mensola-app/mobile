import { RefreshControl, ScrollView, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useTranslation } from "react-i18next";
import { createThemedStyles, useThemeColors } from "@/context/ThemeContext";
import { SearchNoResultsProps } from "./types";

export default function SearchNoResults({ onRefresh, refreshing = false }: SearchNoResultsProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    const { t } = useTranslation();

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            refreshControl={
                onRefresh ? (
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={onRefresh}
                        tintColor={colors.primary}
                        colors={[colors.primary]}
                    />
                ) : undefined
            }
        >
            <View style={styles.iconOuterRing}>
                <View style={styles.iconInnerContainer}>
                    <Ionicons name="search-outline" size={38} color={colors.textMuted} />
                </View>
            </View>
            <Text style={styles.title} accessibilityRole="header">
                {t("search.emptyState.noResultsTitle")}
            </Text>
            <Text style={styles.description}>
                {t("search.emptyState.noResultsDescription")}
            </Text>
        </ScrollView>
    );
}

const useStyles = createThemedStyles((colors, isDark) => ({
    container: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 32,
        paddingBottom: 80,
    },
    iconOuterRing: {
        width: 96,
        height: 96,
        borderRadius: 48,
        backgroundColor: isDark ? "rgba(74, 158, 255, 0.04)" : "rgba(37, 118, 232, 0.06)",
        borderWidth: 1,
        borderColor: isDark ? "rgba(74, 158, 255, 0.1)" : "rgba(37, 118, 232, 0.15)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    iconInnerContainer: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
        color: colors.textPrimary,
        textAlign: "center",
        marginBottom: 8,
        letterSpacing: -0.2,
    },
    description: {
        fontSize: 14,
        lineHeight: 20,
        color: colors.textSecondary,
        textAlign: "center",
        maxWidth: 290,
    },
}));
