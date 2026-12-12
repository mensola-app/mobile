import { createListSheetBaseStyles } from "@/components/CreateListBottomSheet/styles";
import { createThemedStyles } from "@/context/ThemeContext";

export const useStyles = createThemedStyles((colors) => ({
    ...createListSheetBaseStyles(colors),
    deleteBtn: {
        backgroundColor: "rgba(239, 68, 68, 0.12)",
        borderWidth: 1,
        borderColor: "rgba(239, 68, 68, 0.3)",
        marginTop: 4,
    },
    deleteBtnLabel: {
        color: colors.danger,
    },
}));
