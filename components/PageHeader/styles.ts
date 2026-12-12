import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    container: {
        backgroundColor: colors.background,
        paddingHorizontal: 12,
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        height: 48,
        margin: 12,
        gap: 12,
    },
    buttonContainer: {
        flexDirection: "row",
        height: 48,
        borderRadius: 24,
        alignItems: "center",
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    headerButton: {
        height: 48,
        aspectRatio: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    titleContainer: {
        flex: 1,
        height: 48,
        borderRadius: 24,
        paddingHorizontal: 24,
        justifyContent: "center",
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
    },
    titleText: { color: colors.textSecondary, fontSize: 16 },
}));
