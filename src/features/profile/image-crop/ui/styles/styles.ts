import { StyleSheet } from "react-native";

export const createStyles = () => {
  const styles = StyleSheet.create({
    root: {
      width: 160,
      height: 160,
      position: "relative",
      marginBottom: 16,
    },
    btn: {
      position: "absolute",
      right: 0,
      bottom: 0,
      zIndex: 2,
      borderWidth: 1,
    },
  });
  return { styles };
};
