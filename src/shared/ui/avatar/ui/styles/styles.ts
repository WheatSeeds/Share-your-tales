import { StyleSheet } from "react-native";

import { PALETTE } from "../../../../assets/styles/palette";
export const styles = StyleSheet.create({
  root: {
    borderRadius: "100%",
    backgroundColor: PALETTE["light"].bgTertiary,
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  large: {
    width: 160,
    height: 160,
  },
  medium: {
    width: 80,
    height: 80,
  },
  small: {
    width: 40,
    height: 40,
  },
});
