import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import ProfileView from "@/components/Profile";
import { ProfileProvider } from "@/context/ProfileContext";
import { createThemedStyles } from "@/context/ThemeContext";
import { UserId } from "@/types/common.types";

export default function Profile() {
    const styles = useStyles();
    const { userId } = useLocalSearchParams<{ userId: UserId }>();
    return (
        <ProfileProvider userId={userId}>
            <SafeAreaView style={styles.container}>
                <ProfileView />
            </SafeAreaView>
        </ProfileProvider>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: 20,
    },
}));
