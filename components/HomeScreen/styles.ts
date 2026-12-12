import { Dimensions, StyleSheet } from "react-native";
import { createThemedStyles } from "@/context/ThemeContext";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const HERO_HEIGHT = 280;

export const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scroll: {
        flex: 1,
    },
    section: {
        marginTop: 28,
    },
    bottomPad: {
        height: 120,
    },
    errorWrapper: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 32,
        gap: 16,
    },
    errorText: {
        color: colors.textSecondary,
        fontSize: 15,
        textAlign: "center",
    },
    retryBtn: {
        backgroundColor: colors.primary,
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 20,
    },
    retryText: {
        color: colors.onPrimary,
        fontWeight: "700",
        fontSize: 14,
    },
}));

export const useHeaderStyles = createThemedStyles((colors) => ({
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    logoGroup: {
        flexDirection: "row",
        alignItems: "center",
    },
    logoText: {
        color: colors.textPrimary,
        fontSize: 22,
        fontWeight: "800",
        letterSpacing: -0.8,
    },
}));

export const useHeroStyles = createThemedStyles((colors) => ({
    heroCard: {
        width: SCREEN_WIDTH,
        height: HERO_HEIGHT,
        overflow: "hidden",
    },
    heroImage: {
        ...StyleSheet.absoluteFill,
    },
    heroGradient: {
        ...StyleSheet.absoluteFill,
    },
    heroMeta: {
        position: "absolute",
        bottom: 20,
        left: 20,
        right: 20,
    },
    ratingBadge: {
        marginBottom: 8,
    },
    heroTitle: {
        color: colors.textPrimary,
        fontSize: 22,
        fontWeight: "800",
        letterSpacing: -0.3,
        marginBottom: 6,
    },
    heroOverview: {
        color: colors.textSecondary,
        fontSize: 12,
        lineHeight: 17,
    },
    dotsRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 6,
        marginTop: 12,
    },
    dot: {
        height: 6,
        borderRadius: 3,
    },
    dotActive: {
        width: 24,
        backgroundColor: colors.primary,
    },
    dotInactive: {
        width: 6,
        backgroundColor: colors.textMuted,
    },
}));

export const useSectionHeaderStyles = createThemedStyles((colors) => ({
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 20,
        marginBottom: 14,
    },
    title: {
        color: colors.textPrimary,
        fontSize: 18,
        fontWeight: "700",
        letterSpacing: -0.2,
    },
    seeAll: {
        color: colors.primary,
        fontSize: 13,
        fontWeight: "600",
    },
}));

export const useListStyles = createThemedStyles(() => ({
    list: {
        paddingHorizontal: 20,
    },
}));

export const useSkeletonStyles = createThemedStyles((colors) => ({
    wrapper: {
        flex: 1,
        backgroundColor: colors.background,
    },
    dotsRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 14,
        gap: 6,
    },
    dot: {
        marginHorizontal: 2,
    },
    sectionHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: 20,
        marginTop: 28,
        marginBottom: 14,
    },
    row: {
        flexDirection: "row",
        paddingHorizontal: 20,
        gap: 12,
    },
    movieCardSkeleton: {
        alignItems: "flex-start",
    },
    trackCardSkeleton: {
        alignItems: "flex-start",
    },
    mt8: {
        marginTop: 8,
    },
    mt4: {
        marginTop: 4,
    },
}));
