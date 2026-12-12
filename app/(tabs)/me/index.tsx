import { SafeAreaView } from "react-native-safe-area-context";

import ProfileView from "../../../components/Profile";
import { createThemedStyles } from "@/context/ThemeContext";
import { Stack, useRouter } from "expo-router";
import { ProfileProvider } from "../../../context/ProfileContext";

export default function Profile() {
    const styles = useStyles();
    const router = useRouter();
    return (
        <ProfileProvider userId="me">
            <Stack.Screen
                options={
                    {
                        headerTransparent: true,
                        headerBackVisible: false,
                        headerRightActions: [
                            {
                                id: "settings",
                                icon: "menu",
                                size: 22,
                                onPress: () => router.push("/settings"),
                            },
                        ],
                    } as any
                }
            />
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
