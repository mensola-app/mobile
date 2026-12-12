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

    // ── Current Email Badge ──────────────────────────────────────────────────
    currentBadge: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        paddingVertical: 14,
        paddingHorizontal: 16,
        gap: 10,
    },
    currentBadgeText: {
        fontSize: 15,
        color: colors.textSecondary,
        fontWeight: "500",
    },

    // ── Inputs ───────────────────────────────────────────────────────────────
    inputLabel: {
        fontSize: 14,
        color: colors.textPrimary,
        fontWeight: "600",
        marginBottom: 6,
    },
    inputContainer: {
        position: "relative",
        justifyContent: "center",
        marginBottom: 4,
    },
    inputIconLeft: {
        position: "absolute",
        left: 14,
        zIndex: 1,
    },
    inputIconRight: {
        position: "absolute",
        right: 14,
        zIndex: 1,
    },
    textFieldOverride: {
        paddingLeft: 38,
        paddingRight: 44,
        marginBottom: 0,
        height: 52,
        borderRadius: 12,
    },

    // ── OTP Code Verification Container ─────────────────────────────────────
    otpDescription: {
        fontSize: 14,
        color: colors.textSecondary,
        lineHeight: 20,
        marginBottom: 8,
    },
    otpInput: {
        textAlign: "center",
        fontSize: 24,
        letterSpacing: 8,
        paddingLeft: 8, // Center letter spacing visually
        height: 56,
        backgroundColor: colors.surface,
        color: colors.textPrimary,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },

    // ── Security Notice Card ─────────────────────────────────────────────────
    noticeCard: {
        backgroundColor: isDark ? "#0B1320" : colors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: `${colors.primary}26`,
        padding: 16,
        gap: 10,
    },
    noticeHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    noticeTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: colors.textPrimary,
    },
    noticeText: {
        fontSize: 13,
        color: colors.textSecondary,
        lineHeight: 19,
    },

    // ── Helper/Error message ─────────────────────────────────────────────────
    helperText: {
        fontSize: 12,
        color: colors.danger,
        marginTop: -6,
        paddingHorizontal: 4,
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
