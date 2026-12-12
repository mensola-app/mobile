import { Stack, useLocalSearchParams } from "expo-router";
import { View } from "react-native";
import { useTranslation } from "react-i18next";
import { ArtistDetailView } from "@/components/ArtistDetail";
import { useArtistDetails } from "@/hooks/artist/useArtistDetails";
import { createThemedStyles, useThemeColors } from "@/context/ThemeContext";

export default function ArtistDetailScreen() {
    const colors = useThemeColors();
    const styles = useStyles();
    const { t } = useTranslation();
    const { id } = useLocalSearchParams<{ id: string }>();

    const { details, isLoading, isRefreshing, error, isFollowLoading, toggleFollow, refetch } = useArtistDetails(id);

    return (
        <>
            <Stack.Screen
                options={{
                    headerTransparent: true,
                    title: details?.name || t("common.artist", "Sanatçı"),
                    headerTintColor: colors.textPrimary,
                }}
            />
            <View style={styles.container}>
                <ArtistDetailView
                    artistDetails={details}
                    isLoading={isLoading}
                    isRefreshing={isRefreshing}
                    error={error}
                    isFollowLoading={isFollowLoading}
                    onToggleFollow={toggleFollow}
                    onRefetch={refetch}
                />
            </View>
        </>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
}));
