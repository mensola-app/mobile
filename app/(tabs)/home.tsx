import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import HomeScreen from "@/components/HomeScreen";
import { createThemedStyles } from "@/context/ThemeContext";

export default function Home() {
    const styles = useStyles();

    return (
        <SafeAreaView style={styles.container} edges={["top"]}>
            <HomeScreen />
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
}));
