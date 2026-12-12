import { createThemedStyles } from "@/context/ThemeContext";

export const useThreadStyles = createThemedStyles((colors, isDark) => ({
    // ─── Screen ──────────────────────────────────────────────────────────────
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },

    // ─── Hero Header ─────────────────────────────────────────────────────────
    heroCard: {
        paddingHorizontal: 16,
        paddingTop: 8,
        paddingBottom: 12,
        gap: 10,
    },
    heroContextRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 10,
        backgroundColor: colors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    heroPosterWrapper: {
        width: 36,
        height: 50,
        borderRadius: 6,
        overflow: "hidden",
        backgroundColor: colors.surfaceLight,
    },
    heroPoster: {
        width: 36,
        height: 50,
    },
    heroContextInfo: {
        flex: 1,
        gap: 2,
    },
    heroMediaType: {
        fontSize: 10,
        fontWeight: "700",
        color: colors.primary,
        textTransform: "uppercase",
        letterSpacing: 0.8,
    },
    heroMediaTitle: {
        fontSize: 13,
        fontWeight: "700",
        color: colors.textPrimary,
        lineHeight: 18,
    },

    // ─── Hero Interaction Card (Matches InteractionView exactly) ─────────────
    heroInteractionCard: {
        backgroundColor: colors.surfaceLight,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 12,
        gap: 8,
        shadowColor: "#000",
        shadowOpacity: 0.16,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 2,
    },
    heroUserRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    heroUserLeft: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        gap: 8,
    },
    heroUserName: {
        fontSize: 14,
        fontWeight: "700",
        color: colors.textPrimary,
    },
    heroUserHandle: {
        fontSize: 12,
        color: colors.textSecondary,
        marginTop: 1,
    },
    heroBadgesRow: {
        flexDirection: "row",
        gap: 6,
        alignItems: "center",
    },
    heroBadge: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingHorizontal: 7,
        paddingVertical: 4,
        borderRadius: 999,
        backgroundColor: "rgba(255,128,0,0.15)",
    },
    heroBadgeText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#FF8000",
    },
    heroCommentContainer: {
        backgroundColor: colors.surface,
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 8,
        marginVertical: 2,
    },
    heroComment: {
        fontSize: 13,
        color: colors.textPrimary,
        lineHeight: 19,
    },
    heroActionsRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 2,
    },
    heroDate: {
        fontSize: 11,
        color: colors.textSecondary,
    },
    heroActionButtons: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    heroLikeBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: "rgba(74, 158, 255, 0.15)",
    },
    heroLikeBtnActive: {
        backgroundColor: "rgba(239, 68, 68, 0.15)",
    },
    heroLikeText: {
        fontSize: 12,
        fontWeight: "600",
        color: colors.primary,
    },
    heroLikeTextActive: {
        color: colors.danger,
    },
    heroReplyBtn: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 5,
        paddingHorizontal: 8,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: "rgba(74, 158, 255, 0.15)",
    },
    heroReplyText: {
        fontSize: 12,
        fontWeight: "600",
        color: colors.primary,
    },

    // ─── Thread List ──────────────────────────────────────────────────────────
    listContent: {
        paddingTop: 4,
        paddingBottom: 110,
    },
    separator: {
        height: 8,
    },
    loadingContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 32,
    },
    errorContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 24,
        paddingTop: 60,
        gap: 12,
    },
    errorText: {
        fontSize: 15,
        fontWeight: "600",
        color: colors.textSecondary,
        textAlign: "center",
    },
    retryButton: {
        paddingHorizontal: 18,
        paddingVertical: 9,
        backgroundColor: colors.surfaceLight,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: colors.border,
        marginTop: 4,
    },
    retryText: {
        color: colors.primary,
        fontSize: 13,
        fontWeight: "600",
    },
    emptyContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingTop: 40,
        paddingBottom: 20,
        gap: 8,
    },
    emptyText: {
        fontSize: 15,
        fontWeight: "600",
        color: colors.textSecondary,
    },
    emptySubtext: {
        fontSize: 12,
        color: colors.textMuted,
        textAlign: "center",
        paddingHorizontal: 32,
    },
    footerLoader: {
        paddingVertical: 16,
        alignItems: "center",
    },

    // ─── Thread Comment Card ──────────────────────────────────────────────────
    commentCard: {
        marginHorizontal: 16,
        backgroundColor: colors.surfaceLight,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 12,
        gap: 8,
    },
    commentHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 10,
    },
    commentBody: {
        flex: 1,
        gap: 6,
    },
    commentUserRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        flexWrap: "wrap",
    },
    commentUsername: {
        fontSize: 13,
        fontWeight: "700",
        color: colors.textPrimary,
    },
    commentReplyTo: {
        fontSize: 12,
        color: colors.textMuted,
    },
    commentReplyToName: {
        fontSize: 12,
        color: colors.primary,
        fontWeight: "600",
    },
    commentTextContainer: {
        backgroundColor: colors.surface,
        borderRadius: 8,
        paddingHorizontal: 10,
        paddingVertical: 8,
    },
    commentText: {
        fontSize: 13,
        color: colors.textPrimary,
        lineHeight: 18,
    },
    commentFooter: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: 2,
    },
    commentDate: {
        fontSize: 11,
        color: colors.textSecondary,
    },
    commentActionsRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
    },
    commentActionBtn: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 999,
        backgroundColor: "rgba(74, 158, 255, 0.12)",
    },
    commentActionLiked: {
        backgroundColor: "rgba(239, 68, 68, 0.12)",
    },
    commentActionText: {
        fontSize: 11,
        fontWeight: "600",
        color: colors.primary,
    },
    commentActionTextLiked: {
        color: colors.danger,
    },

    // ─── Reply Input Bar ──────────────────────────────────────────────────────
    inputWrapper: {
        position: "absolute",
        left: 0,
        right: 0,
        paddingHorizontal: 12,
        backgroundColor: "transparent",
        zIndex: 10,
    },
    inputCard: {
        backgroundColor: colors.surfaceLight,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: colors.border,
        overflow: "hidden",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.35,
        shadowRadius: 10,
        elevation: 8,
    },
    replyingToBar: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 14,
        paddingVertical: 8,
        backgroundColor: "rgba(74, 158, 255, 0.10)",
        borderBottomWidth: 1,
        borderBottomColor: colors.border,
    },
    replyingToLeft: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        flex: 1,
        marginRight: 8,
    },
    replyingToText: {
        fontSize: 12,
        color: colors.textSecondary,
        flex: 1,
    },
    replyingToName: {
        fontWeight: "700",
        color: colors.primary,
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "flex-end",
        paddingLeft: 14,
        paddingRight: 8,
        paddingVertical: 6,
        gap: 8,
    },
    textInput: {
        flex: 1,
        minHeight: 38,
        maxHeight: 110,
        fontSize: 14,
        color: colors.textPrimary,
        paddingTop: 8,
        paddingBottom: 8,
        paddingRight: 4,
    },
    sendBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 2,
    },
    sendBtnDisabled: {
        backgroundColor: isDark ? "rgba(255, 255, 255, 0.05)" : colors.surfaceLight,
        borderWidth: 1,
        borderColor: colors.border,
    },
}));

export const useStyles = useThreadStyles;
