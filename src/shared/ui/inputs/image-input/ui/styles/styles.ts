import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../assets/styles/palette";
import { TYPOGRAPHY } from "../../../../../assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    width: 343,
    height: 166,
    borderWidth: 1,
    borderRadius: 24,
    borderStyle: "dashed",
    borderColor: PALETTE["light"].borderDefault,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: 343, height: 166 },
  text: {
    color: PALETTE["light"].textPrimary,
    ...TYPOGRAPHY.Body3_Medium_14,
  },
  content: {
    gap: 8,
    alignItems: "center",
  },
});
