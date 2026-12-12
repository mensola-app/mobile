import React, { useEffect, useRef } from "react";
import { Animated, Modal, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { createThemedStyles, useThemeColors } from "@/context/ThemeContext";
import { useTranslation } from "react-i18next";

interface WatchedToastProps {
    visible: boolean;
    onEdit: () => void;
    onHide: () => void;
    /** Otomatik kapanma süresi (ms). Default: 4000 */
    duration?: number;
}

/**
 * Film izlendi olarak işaretlendiğinde ekranın altında çıkan toast bildirimi.
 * "İzlendi olarak eklendi" mesajı ve "Düzenle" butonu içerir.
 * Modal kullanarak tüm ekran üzerinde render edilir.
 */
export default function WatchedToast({ visible, onEdit, onHide, duration = 4000 }: WatchedToastProps) {
    const styles = useStyles();
    const colors = useThemeColors();
    const { t } = useTranslation();
    const translateY = useRef(new Animated.Value(120)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (visible) {
            // Slide in
            Animated.parallel([
                Animated.spring(translateY, {
                    toValue: 0,
                    useNativeDriver: true,
                    bounciness: 4,
                }),
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 250,
                    useNativeDriver: true,
                }),
            ]).start();

            // Otomatik kapat
            timerRef.current = setTimeout(() => {
                animateOut();
            }, duration);
        }

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [visible]);

    const animateOut = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
        Animated.parallel([
            Animated.timing(translateY, {
                toValue: 120,
                duration: 220,
                useNativeDriver: true,
            }),
            Animated.timing(opacity, {
                toValue: 0,
                duration: 220,
                useNativeDriver: true,
            }),
        ]).start(() => {
            onHide();
            // reset for next show
            translateY.setValue(120);
            opacity.setValue(0);
        });
    };

    const handleEdit = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        onEdit();
    };

    if (!visible) return null;

    return (
        <Modal
            transparent
            visible={visible}
            animationType="none"
            statusBarTranslucent
            onRequestClose={animateOut}
        >
            <View style={{ flex: 1 }}>
                {/* Backdrop - dokunulduğunda kapanır */}
                <TouchableOpacity
                    style={styles.overlay}
                    activeOpacity={1}
                    onPress={animateOut}
                />
                <Animated.View
                    style={[
                        styles.container,
                        { transform: [{ translateY }], opacity },
                    ]}
                    pointerEvents="box-none"
                >
                    <View style={styles.toast}>
                        <View style={styles.leftContent}>
                            <View style={styles.iconWrapper}>
                                <Ionicons name="checkmark-circle" size={20} color={colors.success} />
                            </View>
                            <Text style={styles.message}>{t("movies.detail.watchedHistory.addedToast")}</Text>
                        </View>
                        <TouchableOpacity onPress={handleEdit} activeOpacity={0.7} style={styles.editButton}>
                            <Text style={styles.editText}>{t("movies.detail.watchedHistory.editButton")}</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </View>
        </Modal>
    );
}

const useStyles = createThemedStyles((colors, isDark) => ({
    overlay: {
        flex: 1,
    },
    container: {
        position: "absolute",
        bottom: 32,
        left: 16,
        right: 16,
    },
    toast: {
        backgroundColor: isDark ? "#1A2332" : colors.surface,
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 16,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: colors.border,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    leftContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        flex: 1,
    },
    iconWrapper: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: colors.success + "20",
        alignItems: "center",
        justifyContent: "center",
    },
    message: {
        color: colors.textPrimary,
        fontSize: 14,
        fontWeight: "500",
        flex: 1,
    },
    editButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: isDark ? colors.surface : colors.surfaceLight,
    },
    editText: {
        color: colors.primary,
        fontSize: 13,
        fontWeight: "600",
    },
}));
