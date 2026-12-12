import { Redirect } from "expo-router";
import { View, ActivityIndicator } from "react-native";
import { useGlobalUser } from "../context/AuthContext";
import { createThemedStyles, useThemeColors } from "../context/ThemeContext";

export default function Index() {
    const colors = useThemeColors();
    const styles = useStyles();
    const { user, isLoading } = useGlobalUser();

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (user) {
        return <Redirect href="/home" />;
    }

    return <Redirect href="/login" />;
}

const useStyles = createThemedStyles((colors) => ({
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colors.background,
    },
}));
