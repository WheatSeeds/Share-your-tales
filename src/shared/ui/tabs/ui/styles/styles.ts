import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../assets/styles/palette";
import { TYPOGRAPHY } from "../../../../assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    width: 344,
    height: 47,
    borderRadius: 16,
    overflow: "hidden",
    flexDirection: "row",
  },
  tab: {
    width: 172,
    height: 47,
    backgroundColor: PALETTE["light"].bgTertiary,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    ...TYPOGRAPHY.Body4_Regular_18,
  },
  tabText: {
    color: PALETTE["light"].textPrimary,
  },
  tabTextActive: {
    color: PALETTE["light"].textContrast,
  },
  tabActive: {
    backgroundColor: PALETTE["light"].controlPrimaryInitial,
  },
});
