import { StyleSheet } from "react-native";

import { Theme } from "../../../../lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      borderRadius: "100%",
      backgroundColor: theme.color.bgTertiary,
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden",
    },
    image: {
      width: "100%",
      height: "100%",
      resizeMode: "cover",
    },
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
  return { styles };
};
