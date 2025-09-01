import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../assets/styles/palette";
import { TYPOGRAPHY } from "../../../../../assets/styles/typography";

export const textButtonState = StyleSheet.create({
  primary_initial: {
    color: PALETTE["light"].controlTextButtonAccentInitial,
    textDecorationColor: PALETTE["light"].controlTextButtonAccentInitial,
  },
  primary_pressed: {
    color: PALETTE["light"].controlTextButtonAccentPressed,
    textDecorationColor: PALETTE["light"].controlTextButtonAccentInitial,
  },
  primary_disabled: {
    color: PALETTE["light"].controlTextButtonAccentDisabled,
    textDecorationColor: PALETTE["light"].controlTextButtonAccentDisabled,
  },

  secondary_initial: {
    backgroundColor: PALETTE["light"].controlTextButtonInitial,
  },
  secondary_pressed: {
    backgroundColor: PALETTE["light"].controlTextButtonAccentPressed,
  },
  secondary_disabled: {
    backgroundColor: PALETTE["light"].controlTextButtonAccentDisabled,
  },
});

export const textButtonStyles = StyleSheet.create({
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
