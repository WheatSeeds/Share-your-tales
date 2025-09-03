import { StyleSheet } from "react-native";

import { Theme } from "../../../../../shared/lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      alignItems: "center",
      gap: 52,
      backgroundColor: theme.color.bgPrimary,
      flex: 1,
      paddingTop: 28,
    },
    fields: {
      gap: 20,
    },
  });

  return { styles };
};
