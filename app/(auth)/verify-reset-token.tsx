import React, { useEffect } from "react";
import { Text, View, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import TextField from "../../components/TextField";
import Button from "../../components/Button";

import { useVerifyResetCode } from "../../hooks/auth/useVerifyResetCode";
import { createThemedStyles } from "@/context/ThemeContext";
import { useTranslation } from "react-i18next";

export default function VerifyResetTokenScreen() {
    const styles = useStyles();
    const { code, setCode, isLoading, error, handleVerifyToken } = useVerifyResetCode();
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
                        label={t("auth.verifyToken.codeLabel")}
                        type="number"
                        value={code}
                        onChangeText={setCode}
                        editable={!isLoading}
                        returnKeyType="done"
                        onSubmitEditing={handleVerifyToken}
                    />
                    <Button
                        label={t("auth.verifyToken.submitButton")}
                        onPress={handleVerifyToken}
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
