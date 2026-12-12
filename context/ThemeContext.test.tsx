import React from "react";
import { Text, View } from "react-native";
import * as RN from "react-native";
import { render, act } from "@testing-library/react-native";
import { ThemeProvider, useTheme, createThemedStyles } from "./ThemeContext";
import { DarkColors, LightColors } from "@/constants/colors";
import { usePreferences } from "@/hooks/usePreferences";

jest.mock("expo-system-ui", () => ({
    setBackgroundColorAsync: jest.fn().mockResolvedValue(undefined),
}));

const useProbeStyles = createThemedStyles((colors) => ({
    box: {
        backgroundColor: colors.background,
    },
}));

function ThemeProbe({ testIDPrefix = "probe" }: { testIDPrefix?: string }) {
    const { theme, resolvedTheme, isDark, colors } = useTheme();
    const styles = useProbeStyles();

    return (
        <View testID={`${testIDPrefix}-box`} style={styles.box}>
            <Text testID={`${testIDPrefix}-theme`}>{theme}</Text>
            <Text testID={`${testIDPrefix}-resolved`}>{resolvedTheme}</Text>
            <Text testID={`${testIDPrefix}-isDark`}>{String(isDark)}</Text>
            <Text testID={`${testIDPrefix}-bg`}>{colors.background}</Text>
        </View>
    );
}

describe("ThemeContext & createThemedStyles", () => {
    beforeEach(() => {
        act(() => {
            usePreferences.getState().setPreference("theme", "system");
        });
        jest.restoreAllMocks();
    });

    it("resolves system theme to light when device color scheme is light", () => {
        jest.spyOn(RN, "useColorScheme").mockReturnValue("light");

        const { getByTestId } = render(
            <ThemeProvider>
                <ThemeProbe />
            </ThemeProvider>,
        );

        expect(getByTestId("probe-theme").props.children).toBe("system");
        expect(getByTestId("probe-resolved").props.children).toBe("light");
        expect(getByTestId("probe-isDark").props.children).toBe("false");
        expect(getByTestId("probe-bg").props.children).toBe(LightColors.background);
        expect(getByTestId("probe-box").props.style).toEqual(
            expect.objectContaining({ backgroundColor: LightColors.background }),
        );
    });

    it("resolves system theme to dark when device color scheme is dark", () => {
        jest.spyOn(RN, "useColorScheme").mockReturnValue("dark");

        const { getByTestId } = render(
            <ThemeProvider>
                <ThemeProbe />
            </ThemeProvider>,
        );

        expect(getByTestId("probe-resolved").props.children).toBe("dark");
        expect(getByTestId("probe-isDark").props.children).toBe("true");
        expect(getByTestId("probe-bg").props.children).toBe(DarkColors.background);
    });

    it("switches dynamically when preference changes between dark and light", () => {
        jest.spyOn(RN, "useColorScheme").mockReturnValue("dark");

        const { getByTestId } = render(
            <ThemeProvider>
                <ThemeProbe />
            </ThemeProvider>,
        );

        expect(getByTestId("probe-bg").props.children).toBe(DarkColors.background);

        act(() => {
            usePreferences.getState().setPreference("theme", "light");
        });

        expect(getByTestId("probe-theme").props.children).toBe("light");
        expect(getByTestId("probe-resolved").props.children).toBe("light");
        expect(getByTestId("probe-bg").props.children).toBe(LightColors.background);
        expect(getByTestId("probe-box").props.style).toEqual(
            expect.objectContaining({ backgroundColor: LightColors.background }),
        );
    });

    it("supports forcedTheme override for dark-locked subtrees (e.g. TasteCard)", () => {
        jest.spyOn(RN, "useColorScheme").mockReturnValue("light");
        act(() => {
            usePreferences.getState().setPreference("theme", "light");
        });

        const { getByTestId } = render(
            <ThemeProvider>
                <ThemeProbe testIDPrefix="outer" />
                <ThemeProvider forcedTheme="dark">
                    <ThemeProbe testIDPrefix="locked" />
                </ThemeProvider>
            </ThemeProvider>,
        );

        expect(getByTestId("outer-resolved").props.children).toBe("light");
        expect(getByTestId("outer-bg").props.children).toBe(LightColors.background);

        expect(getByTestId("locked-resolved").props.children).toBe("dark");
        expect(getByTestId("locked-bg").props.children).toBe(DarkColors.background);
    });
});
