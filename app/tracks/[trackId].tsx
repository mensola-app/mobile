import { useEffect, useState } from "react";
import { Stack, useLocalSearchParams } from "expo-router";
import { View, Alert } from "react-native";
import { useTranslation } from "react-i18next";
import { TrackDetailView } from "@/components/TrackDetail";
import { useTrackDetails } from "@/hooks/track/useTrackDetails";
import { SpotifyId, TrackId } from "@/types/common.types";
import { useFavoriteTracks } from "@/hooks/track/useFavoriteTracks";
import { createThemedStyles, useThemeColors } from "@/context/ThemeContext";
import ReplaceFavoriteBottomSheet from "@/components/ReplaceFavoriteBottomSheet";

export default function TrackDetailScreen() {
    const colors = useThemeColors();
    const styles = useStyles();
    const { t } = useTranslation();
    const { trackId, type } = useLocalSearchParams<{
        trackId: string;
        type?: "spotify" | "app";
    }>();

    const { trackDetails, isLoading, error, refetchAll, toggleLike, submitInteraction } = useTrackDetails(
        type === "spotify" ? (trackId as SpotifyId) : (trackId as TrackId),
        type ?? "app",
    );
    const { addFavorite, removeFavorite, isLoading: isFavoriteLoading } = useFavoriteTracks();

    const [isFavorite, setIsFavorite] = useState(false);
    const [isReplaceSheetVisible, setIsReplaceSheetVisible] = useState(false);

    useEffect(() => {
        if (trackDetails?.isFavorite !== undefined) {
            setIsFavorite(trackDetails.isFavorite);
        }
    }, [trackDetails?.isFavorite]);

    const handleToggleFavorite = async () => {
        if (!trackDetails?.id) return;

        const previousState = isFavorite;
        setIsFavorite(!previousState);

        try {
            if (previousState) {
                await removeFavorite(trackDetails.id);
            } else {
                await addFavorite(trackDetails.id);
            }
        } catch (error: any) {
            if (error?.error?.code === "MAX_FAVORITES_TRACK_REACHED") {
                setIsReplaceSheetVisible(true);
            } else {
                const apiMessage =
                    error?.error?.message || error?.message || t("search.history.trackAddedError");
                Alert.alert(t("common.error"), apiMessage);
            }
            setIsFavorite(previousState);
        }
    };

    return (
        <>
            <Stack.Screen
                options={
                    {
                        headerTransparent: true,
                        title: trackDetails?.title,
                        headerRightActions: [
                            {
                                id: "add-favorite",
                                icon: "sparkles",
                                size: 22,
                                color: isFavorite ? "#FFD700" : colors.textMuted,
                                onPress: handleToggleFavorite,
                            },
                        ],
                    } as any
                }
            />
            <View style={styles.container}>
                <TrackDetailView
                    trackDetails={trackDetails}
                    isLoading={isLoading}
                    error={error}
                    refetchAll={refetchAll}
                    toggleLike={toggleLike}
                    submitInteraction={submitInteraction}
                />
            </View>
            {trackDetails?.id && (
                <ReplaceFavoriteBottomSheet
                    isVisible={isReplaceSheetVisible}
                    onClose={() => setIsReplaceSheetVisible(false)}
                    type="track"
                    newItemId={trackDetails.id}
                    onSuccess={() => {
                        setIsFavorite(true);
                    }}
                />
            )}
        </>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
}));
