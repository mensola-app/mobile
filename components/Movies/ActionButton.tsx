import { Ionicons } from "@expo/vector-icons";
import { ActivityIndicator, TouchableOpacity } from "react-native";
import { useStyles } from "./styles";
import { IActionBtnProps } from "./types";
import { useThemeColors } from "@/context/ThemeContext";

export default function ActionButton({
    icon,
    iconComponent,
    isActive,
    activeColor,
    onPress,
    disabled,
    isLoading,
    style,
    testID,
}: IActionBtnProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    return (
        <TouchableOpacity
            style={[
                styles.actionBtn,
                isActive && { backgroundColor: activeColor },
                disabled && { opacity: 0.4 },
                style,
            ]}
            activeOpacity={0.7}
            onPress={onPress}
            disabled={disabled || isLoading}
            testID={testID}>
            {isLoading ? (
                <ActivityIndicator size="small" color={colors.textPrimary} />
            ) : iconComponent ? (
                iconComponent
            ) : icon ? (
                <Ionicons name={icon} style={styles.actionBtnIcon} />
            ) : null}
        </TouchableOpacity>
    );
}
