import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../assets/styles/palette";
import { TYPOGRAPHY } from "../../../../../assets/styles/typography";

export const buttonSize = StyleSheet.create({
  large: { width: 343, height: 56, borderRadius: 21 },
  medium: { width: 343, height: 44, borderRadius: 15 },
  small: { width: 148, height: 44, borderRadius: 17 },
});

export const buttonState = StyleSheet.create({
  primary_initial: {
    backgroundColor: PALETTE["light"].controlPrimaryInitial,
  },
  primary_pressed: {
    backgroundColor: PALETTE["light"].controlPrimaryPressed,
  },
  primary_loading: {
    backgroundColor: PALETTE["light"].controlPrimaryInitial,
  },
  primary_disabled: {
    backgroundColor: PALETTE["light"].controlPrimaryDisabled,
  },
  primary_delete: {
    backgroundColor: PALETTE["light"].controlPrimaryDisabled,
  },

  secondary_initial: {
    backgroundColor: PALETTE["light"].controlSecondaryInitial,
  },
  secondary_pressed: {
    backgroundColor: PALETTE["light"].controlSecondaryPressed,
  },
  secondary_loading: {
    backgroundColor: PALETTE["light"].controlSecondaryInitial,
  },
  secondary_disabled: {
    backgroundColor: PALETTE["light"].controlSecondaryDisabled,
  },
  secondary_delete: {
    backgroundColor: PALETTE["light"].controlSecondaryInitial,
  },
});

export const buttonStyles = StyleSheet.create({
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

export const buttonText = StyleSheet.create({
  text: {
    ...TYPOGRAPHY.Body2_Medium_16,
  },
  text_initial: {
    color: PALETTE["light"].textAccent,
  },
  text_pressed: {
    color: PALETTE["light"].textContrast,
  },
  text_loading: {
    color: PALETTE["light"].textDisabled,
  },
  text_disabled: {
    color: PALETTE["light"].textDisabled,
  },
  text_delete: {
    color: PALETTE["light"].textNegative,
  },
});
