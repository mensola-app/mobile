import React, { createContext, useContext, useEffect, useMemo } from "react";
import { Appearance, StyleSheet, useColorScheme } from "react-native";
import * as SystemUI from "expo-system-ui";

import {
    DarkColors,
    LightColors,
    ResolvedTheme,
    ThemeColors,
    ThemePreference,
} from "@/constants/colors";
import { usePreferences } from "@/hooks/usePreferences";

export interface ThemeContextValue {
    theme: ThemePreference;
    resolvedTheme: ResolvedTheme;
    isDark: boolean;
    colors: ThemeColors;
    setTheme: (theme: ThemePreference) => void;
}

const defaultContextValue: ThemeContextValue = {
    theme: "dark",
    resolvedTheme: "dark",
    isDark: true,
    colors: DarkColors,
    setTheme: () => {},
};

const ThemeContext = createContext<ThemeContextValue>(defaultContextValue);

interface ThemeProviderProps {
    children: React.ReactNode;
    /**
     * Optional override to lock a subtree (such as shareable TasteCard)
     * to a specific theme without mutating global app/system state.
     */
    forcedTheme?: ResolvedTheme;
}

export function ThemeProvider({ children, forcedTheme }: ThemeProviderProps) {
    const storedTheme = usePreferences((state) => state.theme);
    const setPreference = usePreferences((state) => state.setPreference);
    const systemColorScheme = useColorScheme();

    const resolvedTheme: ResolvedTheme = useMemo(() => {
        if (forcedTheme) return forcedTheme;
        if (storedTheme === "light" || storedTheme === "dark") {
            return storedTheme;
        }
        return systemColorScheme === "light" ? "light" : "dark";
    }, [forcedTheme, storedTheme, systemColorScheme]);

    const isDark = resolvedTheme === "dark";
    const colors = isDark ? DarkColors : LightColors;

    useEffect(() => {
        if (forcedTheme) return;

        if (typeof Appearance?.setColorScheme === "function") {
            try {
                Appearance.setColorScheme(storedTheme === "system" ? "unspecified" : storedTheme);
            } catch {
                // Ignore on platforms/environments that do not support Appearance.setColorScheme
            }
        }
    }, [forcedTheme, storedTheme]);

    useEffect(() => {
        if (forcedTheme) return;

        SystemUI.setBackgroundColorAsync(colors.background).catch(() => {
            // Ignore in unsupported environments (e.g., Jest)
        });
    }, [forcedTheme, colors.background]);

    const value = useMemo<ThemeContextValue>(() => {
        const setTheme = (nextTheme: ThemePreference) => {
            setPreference("theme", nextTheme);
        };

        return {
            theme: forcedTheme ?? storedTheme,
            resolvedTheme,
            isDark,
            colors,
            setTheme,
        };
    }, [forcedTheme, storedTheme, resolvedTheme, isDark, colors, setPreference]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
    return useContext(ThemeContext);
}

export function useThemeColors(): ThemeColors {
    return useContext(ThemeContext).colors;
}

/**
 * Creates a cached theme-aware StyleSheet hook.
 * Styles are computed at most once for dark mode and once for light mode across the app lifetime.
 */
export function createThemedStyles<T extends StyleSheet.NamedStyles<T> | StyleSheet.NamedStyles<any>>(
    factory: (colors: ThemeColors, isDark: boolean) => T | StyleSheet.NamedStyles<T>,
): () => T {
    let darkStyles: T | null = null;
    let lightStyles: T | null = null;

    return function useThemedStyles(): T {
        const { isDark } = useContext(ThemeContext);
        if (isDark) {
            if (!darkStyles) {
                darkStyles = StyleSheet.create(factory(DarkColors, true)) as T;
            }
            return darkStyles;
        }
        if (!lightStyles) {
            lightStyles = StyleSheet.create(factory(LightColors, false)) as T;
        }
        return lightStyles;
    };
}
