import SearchView from "@/components/Search";
import { createThemedStyles } from "@/context/ThemeContext";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Search() {
    const styles = useStyles();

    return (
        <SafeAreaView style={styles.container}>
            <SearchView />
        </SafeAreaView>
    );
}

const useStyles = createThemedStyles((colors) => ({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        paddingHorizontal: 12,
    },
}));
