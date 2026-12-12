import React from "react";
import { Text, View } from "react-native";
import { useHeaderStyles } from "./styles";

export default function HomeHeader() {
    const headerStyles = useHeaderStyles();

    return (
        <View style={headerStyles.header}>
            <View style={headerStyles.logoGroup}>
                <Text style={headerStyles.logoText}>mensola</Text>
            </View>
        </View>
    );
}
