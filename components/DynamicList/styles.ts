import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    container: {
        width: "100%",
    },
    listTitle: {
        color: colors.textPrimary,
        fontSize: 18,
        fontWeight: "bold",
        marginHorizontal: 24,
        marginTop: 12,
        marginBottom: 16,
    },
    listHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 16,
    },
    seeAll: { color: colors.primary, fontSize: 14, marginTop: 12 },
    horizontalContent: {
        paddingHorizontal: 24,
    },
    verticalContent: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
}));
