import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../shared/assets/styles/palette";

export const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  root: {
    backgroundColor: PALETTE["light"].bgPrimary,
  },
  scroll: {
    flexGrow: 1,
  },
});
