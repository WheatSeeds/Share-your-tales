import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../assets/styles/palette";

export const iconButtonSize = StyleSheet.create({
  large: { width: 56, height: 56, borderRadius: 32 },
  medium: { width: 38, height: 38, borderRadius: 20 },
  small: { width: 29, height: 29, borderRadius: 20 },
  extra_small: { width: 24, height: 24 },
});

export const iconButtonBgState = StyleSheet.create({
  primary_initial: {
    backgroundColor: PALETTE["light"].controlPrimaryInitial,
  },
  primary_pressed: {
    backgroundColor: PALETTE["light"].controlPrimaryPressed,
  },
  primary_disabled: {
    backgroundColor: PALETTE["light"].controlPrimaryLoading,
  },

  secondary_initial: {
    backgroundColor: PALETTE["light"].bgTertiary,
  },
  secondary_pressed: {
    backgroundColor: PALETTE["light"].controlPrimaryPressed,
  },
  secondary_disabled: {
    backgroundColor: PALETTE["light"].bgTertiary,
  },

  tertiary_initial: {
    backgroundColor: "rgba(0, 0, 0, 0)",
  },
  tertiary_pressed: {
    backgroundColor: "rgba(0, 0, 0, 0)",
  },
  tertiary_disabled: {
    backgroundColor: "rgba(0, 0, 0, 0)",
  },
});

export const iconButtonState = {
  primary_initial: PALETTE["light"].iconContrast,
  primary_pressed: PALETTE["light"].iconAccent,
  primary_disabled: PALETTE["light"].iconSecondary,

  secondary_initial: PALETTE["light"].iconPrimary,
  secondary_pressed: PALETTE["light"].iconContrast,
  secondary_disabled: PALETTE["light"].iconSecondary,

  tertiary_initial: PALETTE["light"].iconPrimary,
  tertiary_pressed: PALETTE["light"].iconContrast,
  tertiary_disabled: PALETTE["light"].iconSecondary,
};

export const iconButtonStyles = StyleSheet.create({
  base: {
    justifyContent: "center",
    alignItems: "center",
  },
});
