import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

import AboutView from "@/components/Settings/About";
import { createThemedStyles } from "@/context/ThemeContext";

export default function AboutPage() {
    const styles = useStyles();

    return (
        <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
            <AboutView />
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 24,
    },
}));
