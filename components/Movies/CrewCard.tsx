import { Text, View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { createThemedStyles, useThemeColors } from "@/context/ThemeContext";
import { MovieCreditPerson } from "@/types/movie.types";

interface CrewCardProps {
    person: MovieCreditPerson;
    role: string;
}

export default function CrewCard({ person, role }: CrewCardProps) {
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
                        <Ionicons name="person" size={18} color={colors.textMuted} />
                    </View>
                )}
            </View>
            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={1}>
                    {person.name}
                </Text>
                <Text style={styles.role} numberOfLines={1}>
                    {role}
                </Text>
            </View>
        </View>
    );
}

const useStyles = createThemedStyles((colors) => ({
    card: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        paddingVertical: 6,
    },
    imageWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        overflow: "hidden",
        backgroundColor: colors.surfaceLight,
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
    info: {
        flex: 1,
        gap: 2,
    },
    name: {
        color: colors.textPrimary,
        fontSize: 14,
        fontWeight: "600",
    },
    role: {
        color: colors.textSecondary,
        fontSize: 12,
    },
}));
