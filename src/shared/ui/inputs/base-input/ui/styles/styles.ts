import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../assets/styles/palette";
import { TYPOGRAPHY } from "../../../../../assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    width: 343,
  },
  label: {
    height: 18,
    color: PALETTE["light"].textSecondary,
    ...TYPOGRAPHY.Headline2_Semibold_14,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: PALETTE["light"].bgPrimary,
    borderBottomWidth: 2,
  },
  input: {
    flex: 1,
    height: 49,
    ...TYPOGRAPHY.Body5_Regular_16,
  },
  contentLeft: {
    marginRight: 8,
  },
  contentRight: {
    marginLeft: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  caption: {
    marginTop: 6,
    ...TYPOGRAPHY.Body6_Regular_14,
  },
  captionError: {
    color: PALETTE["light"].borderNegative,
  },
  captionSuccess: {
    color: PALETTE["light"].borderPositive,
  },
});
