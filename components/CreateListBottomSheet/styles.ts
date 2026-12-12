import { ViewStyle, TextStyle, ImageStyle } from "react-native";
import { createThemedStyles } from "@/context/ThemeContext";
import type { ThemeColors } from "@/constants/colors";

export const createListSheetBaseStyles = (colors: ThemeColors) => ({
    container: {
        gap: 16,
        paddingTop: 8,
        paddingBottom: 24,
    } as ViewStyle,
    headerRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 14,
    } as ViewStyle,
    imagePicker: {
        backgroundColor: colors.surface,
        borderRadius: 10,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderStyle: "dashed",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
    } as ViewStyle,
    imagePickerActive: {
        borderStyle: "solid",
        borderColor: "transparent",
    } as ViewStyle,
    playlistImagePicker: {
        width: 76,
        height: 76,
        aspectRatio: 1,
    } as ViewStyle,
    movieImagePicker: {
        width: 60,
        height: 90,
        aspectRatio: 2 / 3,
    } as ViewStyle,
    placeholderContainer: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "100%",
    } as ViewStyle,
    addBadge: {
        position: "absolute",
        bottom: 5,
        right: 5,
        backgroundColor: colors.primary,
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: "center",
        alignItems: "center",
    } as ViewStyle,
    previewImage: {
        width: "100%",
        height: "100%",
        borderRadius: 10,
    } as ImageStyle,
    removeBadge: {
        position: "absolute",
        top: 5,
        right: 5,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: "center",
        alignItems: "center",
    } as ViewStyle,
    titleWrapper: {
        flex: 1,
    } as ViewStyle,
    titleInput: {
        marginBottom: 0,
    } as TextStyle,
    switchRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingVertical: 8,
        paddingHorizontal: 4,
    } as ViewStyle,
    switchLabelGroup: {
        flex: 1,
        marginRight: 12,
    } as ViewStyle,
    switchLabel: {
        color: colors.textPrimary,
        fontSize: 15,
        fontWeight: "600",
    } as TextStyle,
    switchDesc: {
        color: colors.textSecondary,
        fontSize: 12,
        marginTop: 2,
    } as TextStyle,
    errorText: {
        color: colors.danger,
        fontSize: 13,
        textAlign: "center",
    } as TextStyle,
    submitBtn: {
        marginTop: 8,
    } as ViewStyle,
});

export const useStyles = createThemedStyles(createListSheetBaseStyles);
