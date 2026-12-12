import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    button: {
        backgroundColor: colors.surface,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        paddingVertical: 14,
        alignItems: "center",
        justifyContent: "center",
        minHeight: 48,
    },
    disabled: {
        opacity: 0.6,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
    },
    iconWrapper: {
        width: 20,
        height: 20,
        alignItems: "center",
        justifyContent: "center",
    },
    label: {
        color: colors.textPrimary,
        fontSize: 15,
        fontWeight: "600",
    },
}));
