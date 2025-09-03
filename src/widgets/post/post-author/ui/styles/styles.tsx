import { StyleSheet } from "react-native";

import { Theme } from "../../../../../shared/lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      gap: 8,
      flexDirection: "row",
      alignItems: "center",
    },
    name: {
      color: theme.color.textSecondary,
    },
  });
  return { styles };
};
