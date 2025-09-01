import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../shared/assets/styles/palette";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";

export const styles = StyleSheet.create({
  container: {
    height: 77,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  title: {
    ...TYPOGRAPHY.Title2_Semibold_32,
    color: PALETTE["light"].textPrimary,
  },
});
