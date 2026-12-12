import React from "react";
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useStyles } from "./styles";
import { IAddToListSheetItemProps } from "./types";
import { MovieListId } from "@/types/common.types";
import { useThemeColors } from "@/context/ThemeContext";

export default function AddToListSheetItem({
    item,
    onToggle,
    isLoading = false,
    onStatusChange,
}: IAddToListSheetItemProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    const handlePress = () => {
        onToggle(item.id as MovieListId, item.isWatchlist, onStatusChange);
    };

    return (
        <TouchableOpacity style={styles.listItem} onPress={handlePress} activeOpacity={0.7} disabled={isLoading}>
            <View style={styles.listItemLeft}>
                <Ionicons name={item.isWatchlist ? "bookmark" : "list"} style={styles.listItemIcon} />
                <Text style={styles.listItemTitle} numberOfLines={1}>
                    {item.title}
                </Text>
            </View>

            {isLoading ? (
                <ActivityIndicator size="small" color={colors.primary} />
            ) : (
                <View style={[styles.checkbox, item.isChecked && styles.checkboxChecked]}>
                    {item.isChecked && <Ionicons name="checkmark" size={16} color={colors.onPrimary} />}
                </View>
            )}
        </TouchableOpacity>
    );
}
