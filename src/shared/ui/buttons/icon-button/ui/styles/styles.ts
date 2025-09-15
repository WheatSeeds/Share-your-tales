import { StyleSheet } from "react-native";

import { Theme } from "../../../../../lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const iconButtonSize = StyleSheet.create({
    large: { width: 56, height: 56, borderRadius: 32 },
    medium: { width: 38, height: 38, borderRadius: 20 },
    small: { width: 29, height: 29, borderRadius: 20 },
    extra_small: { width: 24, height: 24 },
  });

  const iconButtonBgState = StyleSheet.create({
    primary_initial: {
      backgroundColor: theme.color.controlPrimaryInitial,
    },
    primary_pressed: {
      backgroundColor: theme.color.controlPrimaryPressed,
    },
    primary_disabled: {
      backgroundColor: theme.color.controlPrimaryLoading,
    },

    secondary_initial: {
      backgroundColor: theme.color.bgTertiary,
    },
    secondary_pressed: {
      backgroundColor: theme.color.controlPrimaryPressed,
    },
    secondary_disabled: {
      backgroundColor: theme.color.bgTertiary,
    },

    tertiary_initial: {
      backgroundColor: "transparent",
    },
    tertiary_pressed: {
      backgroundColor: "transparent",
    },
    tertiary_disabled: {
      backgroundColor: "transparent",
    },
  });

  const iconButtonIcon = {
    primary_initial: theme.color.iconContrast,
    primary_pressed: theme.color.iconAccent,
    primary_disabled: theme.color.iconSecondary,

    secondary_initial: theme.color.iconPrimary,
    secondary_pressed: theme.color.iconContrast,
    secondary_disabled: theme.color.iconSecondary,

    tertiary_initial: theme.color.textPrimary,
    tertiary_pressed: theme.color.textSecondary,
    tertiary_disabled: theme.color.iconSecondary,
  };

  const iconButtonStyles = StyleSheet.create({
    base: {
      justifyContent: "center",
      alignItems: "center",
    },
  });

  return {
    iconButtonSize,
    iconButtonBgState,
    iconButtonIcon,
    iconButtonStyles,
  };
};
