import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../assets/styles/palette";
import { TYPOGRAPHY } from "../../../../../assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    width: 73,
    height: 364,
    backgroundColor: PALETTE["light"].controlNegativeUniversal,
    gap: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: PALETTE["light"].textOnColor,
    ...TYPOGRAPHY.Body3_Medium_14,
  },
});
