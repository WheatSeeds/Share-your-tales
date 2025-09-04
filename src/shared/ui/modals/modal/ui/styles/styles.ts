import { StyleSheet } from "react-native";

export const createStyles = () => {
  const styles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalInner: {
      width: "100%",
    },
    modalBase: {},
  });
  return { styles };
};
