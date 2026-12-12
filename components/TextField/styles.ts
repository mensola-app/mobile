import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    textField: {
        backgroundColor: colors.surface,
        color: colors.textPrimary,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: colors.border,
    },
    label: {
        color: colors.textPrimary,
        fontSize: 14,
        marginBottom: 8,
        fontWeight: "600",
    },
}));
