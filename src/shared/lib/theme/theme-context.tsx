import { createContext } from "react";
import React, { memo, useCallback, useMemo, useState } from "react";

import { DarkTheme } from "../../assets/styles/dark-theme";
import { LightTheme } from "../../assets/styles/light-theme";
import { ProvidedValue, Theme } from "./types/types";

export const ThemeContext = createContext<ProvidedValue>({
  theme: LightTheme,
  toggleTheme: () => {},
});

interface Props {
  initial?: Theme;
  children?: React.ReactNode;
}

export const ThemeProvider = memo<Props>(({ initial, children }) => {
  const [theme, setTheme] = useState<Theme>(initial ?? LightTheme);

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => {
      if (currentTheme.id === LightTheme.id) return DarkTheme;
      if (currentTheme.id === DarkTheme.id) return LightTheme;
      return currentTheme;
    });
  }, []);

  const value = useMemo<ProvidedValue>(
    () => ({
      theme,
      toggleTheme,
    }),
    [theme, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
});
