import { useState, useEffect } from "react";
import { ScrollView, RefreshControl, View } from "react-native";
import MovieHero from "./MovieHero";
import MovieOverview from "./MovieOverview";
import MovieCreditsSection from "./MovieCreditsSection";
import LatestComments from "./LatestComments";
import { MovieDetailViewProps } from "./types";
import { createThemedStyles, useThemeColors } from "@/context/ThemeContext";
import WatchedToast from "./WatchedToast";
import WatchedMovieBottomSheet from "./WatchedMovieBottomSheet";
import { WatchedMovie } from "@/types/movie.types";
import { WatchedMovieId } from "@/types/common.types";

export default function MovieDetailView({
    movie,
    isLoading,
    isRefreshing,
    error,
    refetch,
}: MovieDetailViewProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    const [isInteractionSheetOpen, setIsInteractionSheetOpen] = useState<boolean>(false);
    const [localRefreshing, setLocalRefreshing] = useState<boolean>(false);

    // Watched states hoisted to render outside ScrollView
    const [isWatchedSheetOpen, setIsWatchedSheetOpen] = useState<boolean>(false);
    const [showWatchedToast, setShowWatchedToast] = useState<boolean>(false);
    const [isWatched, setIsWatched] = useState<boolean>(movie?.isWatched ?? false);
    const [lastAddedRecordId, setLastAddedRecordId] = useState<WatchedMovieId | null>(null);
    const [editingRecordId, setEditingRecordId] = useState<WatchedMovieId | null>(null);

    useEffect(() => {
        if (movie?.isWatched !== undefined) {
            setIsWatched(movie.isWatched);
        }
    }, [movie?.isWatched]);

    const handleRefresh = async () => {
        if (!refetch) return;
        setLocalRefreshing(true);
        try {
            await refetch();
        } finally {
            setLocalRefreshing(false);
        }
    };

    const isRefreshActive = isRefreshing ?? localRefreshing;

    const handleWatchedSheetAdd = (record: WatchedMovie) => {
        setIsWatched(true);
    };

    const handleWatchedSheetDelete = (watchedMovieId: WatchedMovieId, remainingCount: number) => {
        if (remainingCount === 0) {
            setIsWatched(false);
            setIsWatchedSheetOpen(false);
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 24 }}
                refreshControl={
                    refetch ? (
                        <RefreshControl
                            refreshing={isRefreshActive}
                            onRefresh={handleRefresh}
                            tintColor={colors.primary}
                            colors={[colors.primary]}
                        />
                    ) : undefined
                }
            >
                <MovieHero
                    movie={movie}
                    isLoading={isLoading}
                    error={error}
                    isInteractionSheetOpen={isInteractionSheetOpen}
                    onInteractionSheetOpenChange={setIsInteractionSheetOpen}
                    isWatched={isWatched}
                    setIsWatched={setIsWatched}
                    onShowWatchedToast={(record?: WatchedMovie) => {
                        if (record?.id) {
                            setLastAddedRecordId(record.id as WatchedMovieId);
                        }
                        setShowWatchedToast(true);
                    }}
                    onOpenWatchedSheet={() => {
                        setEditingRecordId(null);
                        setIsWatchedSheetOpen(true);
                    }}
                />
                <MovieOverview movie={movie} />
                <MovieCreditsSection credits={movie?.credits} />
                <LatestComments
                    targetId={movie?.id}
                    movieTitle={movie?.title}
                    interactions={movie?.interactions ?? []}
                    onRateReviewPress={() => setIsInteractionSheetOpen(true)}
                />
            </ScrollView>

            {/* Watched History Bottom Sheet - izlediyse geçmişi göster */}
            {movie?.id && (
                <WatchedMovieBottomSheet
                    isVisible={isWatchedSheetOpen}
                    onClose={() => {
                        setIsWatchedSheetOpen(false);
                        setEditingRecordId(null);
                    }}
                    movieId={movie.id}
                    movieTitle={movie?.title}
                    initialEditingRecordId={editingRecordId}
                    onAdded={handleWatchedSheetAdd}
                    onDeleted={handleWatchedSheetDelete}
                />
            )}

            {/* Toast - sayfanın en altında sabit durur */}
            <WatchedToast
                visible={showWatchedToast}
                onEdit={() => {
                    setShowWatchedToast(false);
                    setEditingRecordId(lastAddedRecordId);
                    setIsWatchedSheetOpen(true);
                }}
                onHide={() => {
                    setShowWatchedToast(false);
                    setLastAddedRecordId(null);
                }}
            />
        </View>
    );
}

const useStyles = createThemedStyles(() => ({
    container: {
        flex: 1,
    },
}));