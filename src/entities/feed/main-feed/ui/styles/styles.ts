import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    position: "relative",
  },
  tabs: {
    left: 16,
    flexDirection: "row",
    justifyContent: "center",
    position: "absolute",
    top: 20,
    zIndex: 10,
  },
  list: {
    paddingTop: 87,
    gap: 4,
  },
});
