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
  details: {
    gap: 20,
    backgroundColor: PALETTE["light"].bgPrimary,
    alignItems: "center",
    flex: 1,
  },
  image: {
    width: 335,
    height: 226,
    borderRadius: 17,
  },
  content: {
    width: 335,
    ...TYPOGRAPHY.Body6_Regular_14,
    color: PALETTE["light"].textPrimary,
  },
  title: {
    ...TYPOGRAPHY.Body2_Medium_16,
    color: PALETTE["light"].textPrimary,
    flexShrink: 1,
    maxWidth: 250,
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
