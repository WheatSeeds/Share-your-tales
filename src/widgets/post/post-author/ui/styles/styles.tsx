import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../shared/assets/styles/palette";

export const styles = StyleSheet.create({
  root: {
    gap: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  name: {
    color: PALETTE["light"].textSecondary,
  },
});
