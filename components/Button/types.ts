import { StyleProp, ViewStyle, TextStyle, TouchableOpacityProps } from "react-native";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export interface IButtonProps extends Partial<TouchableOpacityProps> {
    label: string;
    onPress: () => void;
    variant?: ButtonVariant;
    style?: StyleProp<ViewStyle>;
    labelStyle?: StyleProp<TextStyle>;
    loading?: boolean;
    isLoading?: boolean;
    indicatorColor?: string;
}
