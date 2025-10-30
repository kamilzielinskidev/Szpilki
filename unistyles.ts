import { StyleSheet } from "react-native-unistyles";

const BASE_FONT_SIZE = 16;

const size = {
  one: 1,
  small: 8,
  medium: 16,
  large: 24,
  dynamic: (v: number) => v * BASE_FONT_SIZE,
} as const;

const lightTheme = {
  colors: {
    background: "#eff6ff",
    foreground: "#EDEAE6",
    card: {
      background: "#FFFFFF",
      border: "#bedbff",
    },
    typography: {
      primary: "#1B140C",
      secondary: "#5C5245",
    },
    dimmed: "#ECE8E4",
    tint: "#9A734C",
    activeTint: "#1B140C",
    link: "#1E3799",
    accents: {
      banana: "#F6E58D",
      pumpkin: "#FFBE76",
      grass: "#00a63e",
      apple: "#e7000b",
      storm: "#155dfc",
    },
  },
  size,
} as const;

const appThemes = {
  light: lightTheme,
};

const breakpoints = {
  xs: 0,
  sm: 300,
  md: 500,
  lg: 800,
  xl: 1200,
};

type AppBreakpoints = typeof breakpoints;
type AppThemes = typeof appThemes;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

StyleSheet.configure({
  settings: {
    adaptiveThemes: false,
    initialTheme: "light",
  },
  themes: {
    light: lightTheme,
  },
  breakpoints,
});
