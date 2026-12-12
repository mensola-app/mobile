export type ThemePreference = "dark" | "light" | "system";
export type ResolvedTheme = "dark" | "light";

export interface ThemeColors {
    background: string;
    surface: string;
    surfaceLight: string;
    border: string;

    primary: string;
    primaryHover: string;
    onPrimary: string;
    secondary: string;
    accentPink: string;

    textPrimary: string;
    textSecondary: string;
    textMuted: string;

    danger: string;
    warning: string;
    success: string;

    skeleton: string;
    heroGradientMid: string;
    heroGradientEnd: string;
    overlayBackdrop: string;
}

export const DarkColors: ThemeColors = {
    background: "#080C12",
    surface: "#0D1320",
    surfaceLight: "#111827",
    border: "rgba(255, 255, 255, 0.08)",

    primary: "#4A9EFF",
    primaryHover: "#2F87F5",
    onPrimary: "#FFFFFF",
    secondary: "#7B5BFF",
    accentPink: "#FF5B9E",

    textPrimary: "#F0F4FF",
    textSecondary: "#8A9BBD",
    textMuted: "#4A5568",

    danger: "#EF4444",
    warning: "#F59E0B",
    success: "#10B981",

    skeleton: "#1E293B",
    heroGradientMid: "rgba(8, 12, 18, 0.8)",
    heroGradientEnd: "rgba(8, 12, 18, 0.97)",
    overlayBackdrop: "rgba(0, 0, 0, 0.6)",
};

export const LightColors: ThemeColors = {
    background: "#F8FAFC",
    surface: "#FFFFFF",
    surfaceLight: "#EEF2F6",
    border: "rgba(15, 23, 42, 0.09)",

    primary: "#2576E8",
    primaryHover: "#1D63CA",
    onPrimary: "#FFFFFF",
    secondary: "#6D4AFF",
    accentPink: "#E83E8C",

    textPrimary: "#0F172A",
    textSecondary: "#475569",
    textMuted: "#64748B",

    danger: "#DC2626",
    warning: "#D97706",
    success: "#059669",

    skeleton: "#CBD5E1",
    heroGradientMid: "rgba(248, 250, 252, 0.78)",
    heroGradientEnd: "rgba(248, 250, 252, 0.98)",
    overlayBackdrop: "rgba(15, 23, 42, 0.45)",
};

/**
 * Default static palette (Dark brand palette).
 * Prefer `useTheme()` / `createThemedStyles()` in theme-aware UI components;
 * `Colors` remains exported for brand-locked surfaces (e.g., TasteCard) and legacy tests.
 */
export const Colors: ThemeColors = DarkColors;
