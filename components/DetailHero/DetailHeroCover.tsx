import React from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useStyles } from "./styles";
import { IDetailHeroCoverProps } from "./types";
import { useThemeColors } from "@/context/ThemeContext";

export default function DetailHeroCover({
    imageUri,
    placeholderIcon = "film-outline",
    aspectRatio = 2 / 3,
    borderRadius = 16,
    children,
    style,
    testID,
}: IDetailHeroCoverProps) {
    const styles = useStyles();
    const colors = useThemeColors();

    if (children) {
        return (
            <View
                style={[
                    styles.poster,
                    { aspectRatio, borderRadius },
                    style,
                ]}
                testID={testID}
            >
                {children}
            </View>
        );
    }

    if (imageUri) {
        return (
            <Image
                source={{ uri: imageUri }}
                style={[
                    styles.poster,
                    { aspectRatio, borderRadius },
                    style as any,
                ]}
                contentFit="cover"
                cachePolicy="memory-disk"
                transition={150}
                testID={testID}
            />
        );
    }

    return (
        <View
            style={[
                styles.poster,
                styles.posterPlaceholder,
                { aspectRatio, borderRadius },
                style,
            ]}
            testID={testID}
        >
            <Ionicons name={placeholderIcon} size={36} color={colors.textSecondary} />
        </View>
    );
}
