import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useStyles } from "./styles";
import { AddToPlaylistSheetItemProps } from "./types";
import { useThemeColors } from "@/context/ThemeContext";

export default function AddToPlaylistSheetItem({ item, onToggle, isLoading = false }: AddToPlaylistSheetItemProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    return (
        <TouchableOpacity
            style={styles.listItem}
            onPress={() => onToggle(item.id)}
            activeOpacity={0.7}
            disabled={isLoading}>
            <View style={styles.listItemLeft}>
                <Ionicons name="musical-notes-outline" style={styles.listItemIcon} />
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
