import { TouchableOpacity, Text, ActivityIndicator } from "react-native";

import { useThemeColors } from "@/context/ThemeContext";
import { useStyles } from "./styles";
import { IButtonProps } from "./types";

export default function Button({
    label,
    onPress,
    variant = "primary",
    style,
    labelStyle,
    loading,
    isLoading,
    disabled,
    indicatorColor,
    ...restProps
}: IButtonProps) {
    const styles = useStyles();
    const colors = useThemeColors();

    const isBusy = Boolean(loading || isLoading);
    const isDisabled = Boolean(disabled || isBusy);
    const isPrimary = variant === "primary";

    const variantButtonStyle =
        variant === "secondary"
            ? styles.secondaryButton
            : variant === "outline"
              ? styles.outlineButton
              : variant === "ghost"
                ? styles.ghostButton
                : undefined;

    const resolvedIndicatorColor = indicatorColor ?? (isPrimary ? colors.onPrimary : colors.textPrimary);

    return (
        <TouchableOpacity
            style={[styles.button, variantButtonStyle, isDisabled && styles.disabled, style]}
            onPress={onPress}
            disabled={isDisabled}
            activeOpacity={0.7}
            accessibilityState={{ busy: isBusy, disabled: isDisabled }}
            {...restProps}>
            {isBusy ? (
                <ActivityIndicator size="small" color={resolvedIndicatorColor} />
            ) : (
                <Text style={[styles.label, !isPrimary && styles.nonPrimaryLabel, labelStyle]}>{label}</Text>
            )}
        </TouchableOpacity>
    );
}
