import { StyleSheet } from "react-native";
import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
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
    rowWrapper: {
        gap: "3.5%",
        paddingHorizontal: "4%",
    },
    // Hero Banner styles
    heroBanner: {
        height: 310,
        width: "100%",
        position: "relative",
    },
    bannerBackgroundImg: {
        width: "100%",
        height: "100%",
    },
    bannerGradient: {
        ...StyleSheet.absoluteFill,
    },
    bannerContent: {
        position: "absolute",
        bottom: 12,
        left: 16,
        right: 16,
        flexDirection: "row",
        alignItems: "flex-end",
        gap: 16,
    },
    posterWrapper: {
        width: 110,
    },
    poster: {
        width: "100%",
        aspectRatio: 1,
        borderRadius: 12,
        backgroundColor: colors.surface,
    },
    posterPlaceholder: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.surface,
    },
    infoContainer: {
        flex: 1,
        gap: 4,
        minWidth: 0,
    },
    titleWrapper: {
        flexDirection: "row",
        alignItems: "center",
    },
    movieTitle: {
        color: colors.textPrimary,
        fontSize: 20,
        fontWeight: "bold",
    },
    creatorContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 2,
    },
    avatar: {
        width: 22,
        height: 22,
        borderRadius: 11,
        marginRight: 6,
    },
    avatarPlaceholder: {
        backgroundColor: colors.surfaceLight,
        justifyContent: "center",
        alignItems: "center",
    },
    avatarLetter: {
        color: colors.textPrimary,
        fontSize: 11,
        fontWeight: "bold",
    },
    creatorName: {
        color: colors.textSecondary,
        fontSize: 13,
        fontWeight: "500",
    },
    movieStats: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginTop: 4,
        flexWrap: "wrap",
    },
    actionBar: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginTop: 8,
        width: "100%",
    },
    descriptionSection: {
        paddingHorizontal: 16,
        paddingTop: 14,
        paddingBottom: 4,
    },

    tabContainer: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
        marginTop: 12,
        marginBottom: 16,
        paddingHorizontal: 16,
    },
    tabButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingVertical: 12,
        marginRight: 24,
        borderBottomWidth: 2,
        borderBottomColor: "transparent",
    },
    activeTabButton: {
        borderBottomColor: colors.primary,
    },
    tabText: {
        color: colors.textSecondary,
        fontSize: 15,
        fontWeight: "600",
    },
    activeTabText: {
        color: colors.textPrimary,
    },
    emptyContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 48,
    },
    emptyText: {
        color: colors.textSecondary,
        fontSize: 15,
        marginTop: 12,
        textAlign: "center",
        paddingHorizontal: 24,
    },
    rateButton: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        backgroundColor: "rgba(255, 204, 0, 0.12)",
        paddingVertical: 10,
        paddingHorizontal: 18,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "rgba(255, 204, 0, 0.3)",
        marginTop: 16,
    },
    rateButtonText: {
        fontSize: 14,
        fontWeight: "600",
        color: "#FFCC00",
    },
}));
