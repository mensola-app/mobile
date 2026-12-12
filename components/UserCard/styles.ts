import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    leftWrapper: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        flex: 1,
    },
    nameWrapper: { flex: 1, justifyContent: "center" },
    fullnameText: { fontSize: 14, color: colors.textPrimary, fontWeight: "bold" },
    usernameText: { fontSize: 12, color: colors.textMuted },
    btnFollow: {
        width: 120,
        height: 30,
        paddingVertical: 2,
        alignItems: "center",
        justifyContent: "center",
    },
    btnFollowing: {
        width: 120,
        height: 30,
        paddingVertical: 2,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: colors.surfaceLight,
    },
    btnText: { fontSize: 13, color: colors.onPrimary },
    btnFollowingText: { fontSize: 13, color: colors.textPrimary },
}));
