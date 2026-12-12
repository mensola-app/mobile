import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        width: "100%",
        backgroundColor: colors.background,
        paddingTop: 20,
    },
    listContent: {
        paddingBottom: 40,
    },
    rowWrapper: {
        gap: "3.5%",
        paddingHorizontal: "2%",
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
    },
    emptyContainer: {
        flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
        paddingHorizontal: 24,
        paddingVertical: 48,
    },
    emptyText: {
        color: colors.textSecondary,
        fontSize: 16,
        textAlign: "center",
        marginBottom: 16,
    },
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
        padding: 24,
    },
    errorText: {
        color: colors.textSecondary,
        fontSize: 16,
        textAlign: "center",
        marginBottom: 16,
    },
    retryButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
    },
    retryText: {
        color: colors.onPrimary,
        fontWeight: "600",
    },
}));
