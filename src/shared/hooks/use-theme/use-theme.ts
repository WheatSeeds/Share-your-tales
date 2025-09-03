import { useContext } from "react";

import { ThemeContext } from "../../lib/theme/theme-context";

export const useTheme = () => useContext(ThemeContext);
