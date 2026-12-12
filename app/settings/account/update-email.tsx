import { SafeAreaView } from "react-native-safe-area-context";

import ChangeEmail from "@/components/Settings/ChangeEmail";
import { createThemedStyles } from "@/context/ThemeContext";
import { useGlobalUser } from "@/context/AuthContext";

export default function UpdateEmailPage() {
    const styles = useStyles();
    const { user } = useGlobalUser();

    return (
        <SafeAreaView style={styles.container} edges={["bottom"]}>
            <ChangeEmail currentEmail={user?.email ?? ""} />
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
}));
