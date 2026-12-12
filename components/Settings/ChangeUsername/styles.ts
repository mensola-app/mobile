import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors, isDark) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 120,
        gap: 16,
    },

    // ── Preview Card ──────────────────────────────────────────────────────────
    previewCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.surface,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 16,
        gap: 14,
    },
    previewText: {
        flex: 1,
        gap: 3,
    },
    previewName: {
        fontSize: 16,
        fontWeight: "600",
        color: colors.textPrimary,
    },
    previewHandle: {
        fontSize: 14,
        color: colors.primary,
        fontWeight: "500",
    },

    // ── Public URL Row ────────────────────────────────────────────────────────
    urlRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 4,
    },
    urlText: {
        fontSize: 13,
        color: colors.textMuted,
    },

    // ── Input Field ──────────────────────────────────────────────────────────
    inputContainer: {
        position: "relative",
        justifyContent: "center",
    },
    atSymbol: {
        position: "absolute",
        left: 14,
        zIndex: 1,
        fontSize: 17,
        color: colors.textMuted,
        fontWeight: "500",
    },
    statusIcon: {
        position: "absolute",
        right: 14,
        zIndex: 1,
        width: 22,
        alignItems: "center",
        justifyContent: "center",
    },
    textFieldOverride: {
        paddingLeft: 34,
        paddingRight: 44,
        marginBottom: 0,
        height: 52,
        borderRadius: 12,
    },

    // ── Helper text under input ───────────────────────────────────────────────
    helperText: {
        fontSize: 12,
        marginTop: -8,
        paddingHorizontal: 4,
    },
    helperAvailable: {
        color: colors.success,
    },
    helperTaken: {
        color: colors.danger,
    },

    // ── Guidelines Card ───────────────────────────────────────────────────────
    guidelinesCard: {
        backgroundColor: isDark ? "#0B1320" : colors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: `${colors.primary}26`,
        padding: 16,
        gap: 10,
    },
    guidelinesHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
    },
    guidelinesTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: colors.textPrimary,
    },
    bulletRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
    },
    bulletDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: colors.textSecondary,
        marginTop: 7,
    },
    bulletText: {
        flex: 1,
        fontSize: 13,
        color: colors.textSecondary,
        lineHeight: 19,
    },
    bulletHighlight: {
        color: colors.primary,
        fontWeight: "600",
    },

    // ── Save Button (pinned) ──────────────────────────────────────────────────
    footer: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 20,
        paddingBottom: 36,
        paddingTop: 16,
        backgroundColor: colors.background,
        borderTopWidth: 1,
        borderTopColor: colors.border,
    },
    saveButton: {
        borderRadius: 14,
        paddingVertical: 15,
        alignItems: "center",
    },
    saveButtonDisabled: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    saveButtonLabel: {
        fontSize: 16,
        fontWeight: "700",
    },
    saveButtonLabelDisabled: {
        color: colors.textMuted,
    },
}));
