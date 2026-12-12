import SettingsView from "@/components/Settings";
import { createThemedStyles } from "@/context/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsPage() {
    const styles = useStyles();

    return (
        <SafeAreaView style={styles.container} edges={["bottom", "left", "right"]}>
            <SettingsView />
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
