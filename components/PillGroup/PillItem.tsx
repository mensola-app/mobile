import { Text, TouchableOpacity } from "react-native";
import { PillItemProps } from "./types";
import { useStyles } from "./styles";
import { Ionicons } from "@expo/vector-icons";

export default function PillItem({ label, icon, isSelected, onPress }: PillItemProps) {
    const styles = useStyles();
    return (
        <TouchableOpacity activeOpacity={0.7} onPress={onPress} style={[styles.pill, isSelected && styles.activePill]}>
            {icon && <Ionicons name={icon} style={[styles.icon, isSelected && styles.activeIcon]} />}
            <Text style={[styles.text, isSelected && styles.activeText]}>{label}</Text>
        </TouchableOpacity>
    );
}
