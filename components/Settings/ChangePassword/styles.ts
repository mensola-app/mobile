import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 120,
        gap: 16,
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

    // ── Forgot Password ──────────────────────────────────────────────────────
    forgotPasswordContainer: {
        alignItems: "flex-end",
        marginTop: 4,
        marginBottom: 8,
    },
    forgotPasswordText: {
        fontSize: 13,
        color: colors.primary,
        fontWeight: "600",
    },

    // ── Requirements Checklist ───────────────────────────────────────────────
    requirementsContainer: {
        backgroundColor: colors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 16,
        gap: 10,
        marginTop: 8,
    },
    requirementRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    requirementText: {
        fontSize: 13,
        color: colors.textSecondary,
    },
    requirementTextSuccess: {
        color: colors.textMuted,
        textDecorationLine: "line-through",
    },

    // ── Helper/Error message ─────────────────────────────────────────────────
    helperText: {
        fontSize: 12,
        color: colors.danger,
        marginTop: 4,
        paddingHorizontal: 4,
    },

    // ── Action Button (pinned) ───────────────────────────────────────────────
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
