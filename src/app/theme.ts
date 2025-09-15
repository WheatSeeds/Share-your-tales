export type ThemeType = "light" | "dark";

let currentTheme: ThemeType = "light";

export const setTheme = (theme: ThemeType) => {
  currentTheme = theme;
};

export const getTheme = (): ThemeType => currentTheme;
