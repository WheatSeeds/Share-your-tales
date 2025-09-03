import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../../shared/assets/styles/palette";

export const styles = StyleSheet.create({
  root: {
    alignItems: "center",
    gap: 52,
    backgroundColor: PALETTE["light"].bgPrimary,
    flex: 1,
    paddingTop: 28,
  },
  fields: {
    gap: 20,
  },
});
