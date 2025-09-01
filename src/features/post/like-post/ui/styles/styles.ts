import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../shared/assets/styles/palette";
import { TYPOGRAPHY } from "../../../../../shared/assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    gap: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  count: {
    color: PALETTE["light"].textPrimary,
    ...TYPOGRAPHY.Body6_Regular_14,
  },
});
