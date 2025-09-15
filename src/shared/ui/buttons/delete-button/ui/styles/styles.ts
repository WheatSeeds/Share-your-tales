import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../assets/styles/typography";
import { Theme } from "../../../../../lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      width: 73,
      height: 364,
      backgroundColor: theme.color.controlNegativeUniversal,
      gap: 8,
      justifyContent: "center",
      alignItems: "center",
    },
    text: {
      color: theme.color.textOnColor,
      ...TYPOGRAPHY.Body3_Medium_14,
    },
  });
  return { styles };
};
