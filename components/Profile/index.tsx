import { RefreshControl, ScrollView, View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useStyles } from "./styles";

import ProfileHeader from "./ProfileHeader";
import ProfileBody from "./ProfileBody";
import ProfileFooter from "./ProfileFooter";
import { useProfileContext } from "@/context/ProfileContext";
import { useThemeColors } from "@/context/ThemeContext";
import { useTranslation } from "react-i18next";

export default function ProfileView() {
    const styles = useStyles();
    const colors = useThemeColors();
    const { refetch, isLoading, hasAccess } = useProfileContext();
    const { t } = useTranslation();
    return (
        <ScrollView
            style={{ backgroundColor: colors.background }}
            refreshControl={
                <RefreshControl
                    refreshing={isLoading}
                    onRefresh={refetch}
                    tintColor={colors.primary}
                    colors={[colors.primary]}
                />
            }
            contentContainerStyle={styles.scrollContent}>
            <ProfileHeader />
            <View style={styles.divider} />

            {hasAccess ? (
                <>
                    <ProfileBody />
                    <ProfileFooter />
                </>
            ) : (
                <View style={styles.privateContainer}>
                    <Ionicons name="lock-closed-outline" size={48} color={colors.textSecondary} />
                    <Text style={styles.privateText}>{t("profile.private.title")}</Text>
                    <Text style={styles.privateSubText}>
                        {t("profile.private.subtitle")}
                    </Text>
                </View>
            )}
        </ScrollView>
    );
}

