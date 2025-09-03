import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../../shared/assets/styles/palette";
import { TYPOGRAPHY } from "../../../../../../shared/assets/styles/typography";

export const styles = StyleSheet.create({
  root: {
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
    gap: 24,
    marginTop: 152,
  },
  text: {
    ...TYPOGRAPHY.Body5_Regular_16,
    color: PALETTE["light"].textPrimary,
    textAlign: "center",
  },
});
