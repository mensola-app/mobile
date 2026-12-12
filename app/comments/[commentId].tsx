import React, { useMemo } from "react";
import { View } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";

import { CommentThreadView, CommentDetailParams } from "@/components/CommentThread";
import { createThemedStyles } from "@/context/ThemeContext";
import { useCommentDetail } from "@/hooks/comment/useCommentDetail";
import { CommentId } from "@/types/common.types";
import { InteractionItemResponse } from "@/types/interaction.types";
import { logger } from "@/utils/logger";

export default function CommentDetailScreen() {
    const styles = useStyles();
    const { t } = useTranslation();
    const params = useLocalSearchParams<CommentDetailParams>();
    const commentId = params.commentId as CommentId;

    // Parse serialized interaction from navigation params safely
    const interactionData: InteractionItemResponse | null = useMemo(() => {
        try {
            return params.interactionData ? JSON.parse(params.interactionData) : null;
        } catch (err) {
            logger.warn("Failed to parse interactionData in CommentDetailScreen", err);
            return null;
        }
    }, [params.interactionData]);

    const thread = useCommentDetail(commentId, interactionData);

    return (
        <View style={styles.screen}>
            <Stack.Screen options={{ title: t("comments.threadTitle", "Tartışma") }} />
            <CommentThreadView
                mediaPoster={params.mediaPoster}
                mediaTitle={params.mediaTitle}
                mediaType={params.mediaType}
                thread={thread}
            />
        </View>
    );
}

const useStyles = createThemedStyles((colors) => ({
    screen: {
        flex: 1,
        backgroundColor: colors.background,
    },
}));
