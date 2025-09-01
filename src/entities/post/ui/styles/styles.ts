import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../shared/assets/styles/palette";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";

export const styles = StyleSheet.create({
  preview: {
    height: 364,
    width: 375,
    backgroundColor: PALETTE["light"].bgSecondary,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  image: {
    width: 335,
    height: 226,
    borderRadius: 17,
  },
  title: {
    ...TYPOGRAPHY.Body2_Medium_16,
    color: PALETTE["light"].textPrimary,
  },
  date: {
    ...TYPOGRAPHY.Body6_Regular_14,
    color: PALETTE["light"].textSecondary,
  },
  header: {
    flexDirection: "row",
    width: 335,
    justifyContent: "space-between",
  },
  footer: {
    flexDirection: "row",
    width: 335,
    justifyContent: "space-between",
    marginTop: 8,
  },
});
