import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    container: { flexDirection: "row", gap: 8, marginTop: 8 },
    pill: {
        paddingVertical: 4,
        paddingHorizontal: 16,
        borderRadius: 20,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    activePill: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    text: { color: colors.textMuted, fontSize: 14, fontWeight: "600" },
    activeText: { color: colors.onPrimary },
    icon: { color: colors.textMuted, fontSize: 14, fontWeight: "600" },
    activeIcon: { color: colors.onPrimary },
}));
