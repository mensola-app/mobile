import { SafeAreaView } from "react-native-safe-area-context";

import ChangePassword from "@/components/Settings/ChangePassword";
import { createThemedStyles } from "@/context/ThemeContext";

export default function UpdatePasswordPage() {
    const styles = useStyles();

    return (
        <SafeAreaView style={styles.container} edges={["bottom"]}>
            <ChangePassword />
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
}));
