import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../assets/styles/typography";
import { Theme } from "../../../../../lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const textButtonState = StyleSheet.create({
    primary_initial: {
      color: theme.color.controlTextButtonAccentInitial,
      textDecorationColor: theme.color.controlTextButtonAccentInitial,
    },
    primary_pressed: {
      color: theme.color.controlTextButtonAccentPressed,
      textDecorationColor: theme.color.controlTextButtonAccentInitial,
    },
    primary_disabled: {
      color: theme.color.controlTextButtonAccentDisabled,
      textDecorationColor: theme.color.controlTextButtonAccentDisabled,
    },

    secondary_initial: {
      backgroundColor: theme.color.controlTextButtonInitial,
    },
    secondary_pressed: {
      backgroundColor: theme.color.controlTextButtonAccentPressed,
    },
    secondary_disabled: {
      backgroundColor: theme.color.controlTextButtonAccentDisabled,
    },
  });

  const textButtonStyles = StyleSheet.create({
    base: {
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "row",
      gap: 8,
    },
    textDecoration: {
      textDecorationLine: "underline",
      textDecorationStyle: "solid",
    },
    text: {
      ...TYPOGRAPHY.Body4_Regular_18,
    },
  });

  return { textButtonState, textButtonStyles };
};
