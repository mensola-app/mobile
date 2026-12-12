import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    horizontalCard: { height: 70, flexDirection: "row", gap: 12, alignItems: "center" },
    verticalCard: { width: 140 },
    infoWrapper: { flex: 1, justifyContent: "center" },
    verticalInfoWrapper: { flex: 0, width: "100%" },
    imageWrapper: {
        aspectRatio: 1,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
    },
    horizontalImageWrapper: { width: 70 },
    verticalImageWrapper: { width: "100%" },
    fullImage: { width: "100%", height: "100%", objectFit: "cover" },
    mainTitle: { color: colors.textPrimary, fontSize: 14, fontWeight: "bold", marginTop: 10 },
    compactMainTitle: { fontSize: 11.5, fontWeight: "600", marginTop: 5, lineHeight: 15 },
    albumTitle: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    subTitle: { color: colors.textSecondary, fontSize: 12, marginTop: 2 },
    compactSubTitle: { fontSize: 10, marginTop: 1, lineHeight: 13 },
    placeholderContainer: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.surface,
    },
    gridContainer: {
        width: "100%",
        height: "100%",
        flexDirection: "row",
        flexWrap: "wrap",
    },
    gridImage: {
        width: "50%",
        height: "50%",
    },
}));
