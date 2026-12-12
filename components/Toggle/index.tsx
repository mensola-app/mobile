import React, { useEffect, useRef } from "react";
import { Animated, TouchableWithoutFeedback } from "react-native";
import { createThemedStyles, useTheme } from "@/context/ThemeContext";

interface ToggleProps {
    value: boolean;
    onValueChange: (value: boolean) => void;
    disabled?: boolean;
    activeColor?: string;
    inactiveColor?: string;
    thumbColor?: string;
}

export default function Toggle({
    value,
    onValueChange,
    disabled = false,
    activeColor,
    inactiveColor,
    thumbColor,
}: ToggleProps) {
    const styles = useStyles();
    const { colors, isDark } = useTheme();
    const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

    const resolvedActiveColor = activeColor ?? colors.primary;
    const resolvedInactiveColor = inactiveColor ?? (isDark ? colors.skeleton : "#CBD5E1");
    const resolvedThumbColor = thumbColor ?? colors.onPrimary;

    useEffect(() => {
        Animated.timing(animatedValue, {
            toValue: value ? 1 : 0,
            duration: 200,
            useNativeDriver: false, // Color interpolation and position calculations require JS thread
        }).start();
    }, [value, animatedValue]);

    const translateX = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [2, 18], // Container width (42) - Thumb diameter (22) - padding (2) = 18
    });

    const backgroundColor = animatedValue.interpolate({
        inputRange: [0, 1],
        outputRange: [resolvedInactiveColor, resolvedActiveColor],
    });

    return (
        <TouchableWithoutFeedback
            disabled={disabled}
            onPress={() => !disabled && onValueChange(!value)}
        >
            <Animated.View style={[styles.container, { backgroundColor, opacity: disabled ? 0.5 : 1 }]}>
                <Animated.View
                    style={[
                        styles.thumb,
                        {
                            backgroundColor: resolvedThumbColor,
                            transform: [{ translateX }],
                        },
                    ]}
                />
            </Animated.View>
        </TouchableWithoutFeedback>
    );
}

const useStyles = createThemedStyles((_colors, isDark) => ({
    container: {
        width: 42,
        height: 26,
        borderRadius: 13,
        padding: 2,
        justifyContent: "center",
    },
    thumb: {
        width: 22,
        height: 22,
        borderRadius: 11,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 1.5,
        },
        shadowOpacity: isDark ? 0.25 : 0.2,
        shadowRadius: 2.5,
        elevation: 2,
    },
}));
