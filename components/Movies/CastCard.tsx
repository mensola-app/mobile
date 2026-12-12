import { Text, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { createThemedStyles, useThemeColors } from "@/context/ThemeContext";
import { MovieCreditPerson } from "@/types/movie.types";

interface CastCardProps {
    person: MovieCreditPerson;
}

export default function CastCard({ person }: CastCardProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    const hasImage = !!person.profilePath && person.profilePath !== "";

    return (
        <View style={styles.card}>
            <View style={styles.imageWrapper}>
                {hasImage ? (
                    <Image
                        source={{ uri: person.profilePath }}
                        style={styles.image}
                        contentFit="cover"
                        cachePolicy="memory-disk"
                        transition={150}
                    />
                ) : (
                    <View style={[styles.image, styles.placeholder]}>
                        <Ionicons name="person" size={28} color={colors.textMuted} />
                    </View>
                )}
            </View>
            <Text style={styles.name} numberOfLines={2}>
                {person.name}
            </Text>
            {person.character ? (
                <Text style={styles.character} numberOfLines={2}>
                    {person.character}
                </Text>
            ) : null}
        </View>
    );
}

const CARD_WIDTH = 100;

const useStyles = createThemedStyles((colors) => ({
    card: {
        width: CARD_WIDTH,
        alignItems: "center",
    },
    imageWrapper: {
        width: CARD_WIDTH,
        height: CARD_WIDTH * 1.3,
        borderRadius: 12,
        overflow: "hidden",
        backgroundColor: colors.surfaceLight,
        marginBottom: 8,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    placeholder: {
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.surface,
    },
    name: {
        color: colors.textPrimary,
        fontSize: 12,
        fontWeight: "600",
        textAlign: "center",
        lineHeight: 16,
    },
    character: {
        color: colors.textSecondary,
        fontSize: 11,
        textAlign: "center",
        marginTop: 2,
        lineHeight: 14,
    },
}));
