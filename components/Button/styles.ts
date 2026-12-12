import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    button: {
        backgroundColor: colors.primary,
        borderRadius: 8,
        paddingVertical: 14,
        alignItems: "center",
        justifyContent: "center",
        minHeight: 48,
    },
    secondaryButton: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    outlineButton: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: colors.border,
    },
    ghostButton: {
        backgroundColor: "transparent",
    },
    label: {
        color: colors.onPrimary,
        fontSize: 16,
        fontWeight: "bold",
    },
    nonPrimaryLabel: {
        color: colors.textPrimary,
    },
    disabled: {
        opacity: 0.6,
    },
}));
