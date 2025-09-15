import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../assets/styles/typography";
import { Theme } from "../../../../../lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      ...TYPOGRAPHY.Caption1_Regular_12,
    },
    focusedColor: {
      color: theme.color.textPositive,
    },
    defaultColor: {
      color: theme.color.textTertiary,
    },
  });
  return { styles };
};
