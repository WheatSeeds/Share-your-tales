import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../shared/assets/styles/palette";
import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    backgroundColor: PALETTE["light"].bgPrimary,
  },
  primary: {
    height: 77,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  secondary: {
    height: 64,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  backButton: {
    position: "absolute",
    left: 19,
  },
  titlePrimary: {
    ...TYPOGRAPHY.Title2_Semibold_32,
    color: PALETTE["light"].textPrimary,
  },
  titleSecondary: {
    ...TYPOGRAPHY.Headline1_Semibold_18,
    color: PALETTE["light"].textPrimary,
  },
});
