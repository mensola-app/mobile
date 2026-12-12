import React, { useEffect } from "react";
import { Text, View, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TextField from "../../components/TextField";
import Button from "../../components/Button";

import { useResetPassword } from "../../hooks/auth/useResetPassword";
import { createThemedStyles } from "@/context/ThemeContext";
import { useTranslation } from "react-i18next";

export default function ResetPasswordScreen() {
    const styles = useStyles();
    const { newPassword, setNewPassword, isLoading, error, handleResetPassword } = useResetPassword();
    const { t } = useTranslation();

    useEffect(() => {
        if (isLoading) return;
        if (error) return Alert.alert(t("common.error"), error);
    }, [isLoading, error]);

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.innerContainer}>
                <View style={styles.headerContainer}>
                    <Text style={styles.logoText}>mensola</Text>
                </View>

                <View style={styles.formContainer}>
                    <TextField
                        label={t("auth.resetPassword.newPasswordLabel")}
                        type="password"
                        placeholder={t("auth.resetPassword.newPasswordPlaceholder")}
                        value={newPassword}
                        onChangeText={setNewPassword}
                        editable={!isLoading}
                        returnKeyType="go"
                        onSubmitEditing={handleResetPassword}
                    />
                    <Button
                        label={t("auth.resetPassword.submitButton")}
                        onPress={handleResetPassword}
                        loading={isLoading}
                        disabled={isLoading}
                    />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: { flex: 1, backgroundColor: colors.background },
    innerContainer: {
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
    },
    headerContainer: { alignItems: "center", marginBottom: 48 },
    logoText: {
        fontSize: 42,
        fontWeight: "bold",
        color: colors.textPrimary,
        letterSpacing: 1.5,
    },
    formContainer: { marginBottom: 24 },
}));
