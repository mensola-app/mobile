import { SafeAreaView } from "react-native-safe-area-context";

import ChangeUsername from "@/components/Settings/ChangeUsername";
import { createThemedStyles } from "@/context/ThemeContext";
import { useGlobalUser } from "@/context/AuthContext";

export default function UpdateUsernamePage() {
    const styles = useStyles();
    const { user } = useGlobalUser();

    return (
        <SafeAreaView style={styles.container} edges={["bottom"]}>
            <ChangeUsername
                currentUsername={user?.username ?? ""}
                currentFullname={user?.fullname}
                currentAvatar={user?.avatar?.toString()}
                userId={user?.id}
            />
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
}));
