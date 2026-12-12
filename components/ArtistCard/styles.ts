import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    card: {
        width: 120,
        marginRight: 16,
        alignItems: "center",
    },
    avatarWrapper: {
        width: 120,
        height: 120,
        borderRadius: 60,
        overflow: "hidden",
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    fullImage: {
        width: "100%",
        height: "100%",
        resizeMode: "cover",
    },
    mainTitle: {
        color: colors.textPrimary,
        fontSize: 14,
        fontWeight: "bold",
        marginTop: 10,
        textAlign: "center",
    },
    subTitle: {
        color: colors.textSecondary,
        fontSize: 12,
        marginTop: 2,
        textAlign: "center",
    },
}));
