import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../assets/styles/typography";
import { Theme } from "../../../../../lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const buttonSize = StyleSheet.create({
    large: { width: 343, height: 56, borderRadius: 21 },
    medium: { width: 343, height: 44, borderRadius: 15 },
    small: { width: 148, height: 44, borderRadius: 17 },
  });

  const buttonState = StyleSheet.create({
    primary_initial: {
      backgroundColor: theme.color.controlPrimaryInitial,
    },
    primary_pressed: {
      backgroundColor: theme.color.controlPrimaryPressed,
    },
    primary_loading: {
      backgroundColor: theme.color.controlPrimaryInitial,
    },
    primary_disabled: {
      backgroundColor: theme.color.controlPrimaryDisabled,
    },
    primary_delete: {
      backgroundColor: theme.color.controlPrimaryDisabled,
    },

    secondary_initial: {
      backgroundColor: theme.color.controlSecondaryInitial,
    },
    secondary_pressed: {
      backgroundColor: theme.color.controlSecondaryPressed,
    },
    secondary_loading: {
      backgroundColor: theme.color.controlSecondaryInitial,
    },
    secondary_disabled: {
      backgroundColor: theme.color.controlSecondaryDisabled,
    },
    secondary_delete: {
      backgroundColor: theme.color.controlSecondaryInitial,
    },
  });

  const buttonStyles = StyleSheet.create({
    base: {
      justifyContent: "center",
      alignItems: "center",
    },
    content: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
    },
  });

  const buttonText = StyleSheet.create({
    text: {
      ...TYPOGRAPHY.Body2_Medium_16,
    },
    text_initial: {
      color: theme.color.textAccent,
    },
    text_pressed: {
      color: theme.color.textContrast,
    },
    text_loading: {
      color: theme.color.textDisabled,
    },
    text_disabled: {
      color: theme.color.textDisabled,
    },
    text_delete: {
      color: theme.color.textNegative,
    },
  });
  return { buttonSize, buttonState, buttonStyles, buttonText };
};
