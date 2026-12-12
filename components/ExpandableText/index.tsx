import React, { useEffect, useState } from "react";
import {
    NativeSyntheticEvent,
    StyleProp,
    Text,
    TextLayoutEventData,
    TextStyle,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";
import { createThemedStyles } from "@/context/ThemeContext";

export interface ExpandableTextProps {
    text: string;
    maxLines?: number;
    style?: StyleProp<TextStyle>;
    moreText: string;
    lessText: string;
    toggleStyle?: StyleProp<TextStyle>;
    toggleButtonStyle?: StyleProp<ViewStyle>;
    containerStyle?: StyleProp<ViewStyle>;
    pressWholeText?: boolean;
    testID?: string;
}

/**
 * Renders text clamped to `maxLines` with a reliable expand/collapse toggle.
 * Uses an off-visibility un-clamped Text pass to measure true line count,
 * because React Native's `onTextLayout` on a `numberOfLines`-clamped Text
 * reports the already-truncated line count on initial render.
 */
export default function ExpandableText({
    text,
    maxLines = 3,
    style,
    moreText,
    lessText,
    toggleStyle,
    toggleButtonStyle,
    containerStyle,
    pressWholeText = false,
    testID,
}: ExpandableTextProps) {
    const styles = useStyles();
    const [isExpanded, setIsExpanded] = useState(false);
    const [isTruncated, setIsTruncated] = useState(false);
    const [hasMeasured, setHasMeasured] = useState(false);

    useEffect(() => {
        setIsExpanded(false);
        setIsTruncated(false);
        setHasMeasured(false);
    }, [text, maxLines]);

    const handleMeasureLayout = (e: NativeSyntheticEvent<TextLayoutEventData>) => {
        if (!hasMeasured) {
            setIsTruncated(e.nativeEvent.lines.length > maxLines);
            setHasMeasured(true);
        }
    };

    const toggleExpanded = () => {
        setIsExpanded((prev) => !prev);
    };

    const textBlock = (
        <View style={styles.measureWrapper}>
            {!hasMeasured && (
                <Text
                    style={[style, styles.measureText]}
                    pointerEvents="none"
                    accessibilityElementsHidden
                    importantForAccessibility="no"
                    testID={testID ? `${testID}-measure` : "expandable-text-measure"}
                    onTextLayout={handleMeasureLayout}>
                    {text}
                </Text>
            )}
            <Text style={style} numberOfLines={isExpanded ? undefined : maxLines} testID={testID}>
                {text}
            </Text>
        </View>
    );

    const toggleLabel = isExpanded ? lessText : moreText;

    if (pressWholeText) {
        return (
            <TouchableOpacity
                style={containerStyle}
                onPress={toggleExpanded}
                disabled={!isTruncated}
                activeOpacity={0.7}>
                {textBlock}
                {isTruncated && <Text style={toggleStyle}>{toggleLabel}</Text>}
            </TouchableOpacity>
        );
    }

    return (
        <View style={containerStyle}>
            {textBlock}
            {isTruncated && (
                <TouchableOpacity style={toggleButtonStyle} onPress={toggleExpanded} activeOpacity={0.7}>
                    <Text style={toggleStyle}>{toggleLabel}</Text>
                </TouchableOpacity>
            )}
        </View>
    );
}

const useStyles = createThemedStyles(() => ({
    measureWrapper: {
        position: "relative",
    },
    measureText: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        opacity: 0,
    },
}));
