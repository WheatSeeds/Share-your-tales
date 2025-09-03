import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../shared/assets/styles/typography";
import { Theme } from "../../../../../shared/lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      gap: 4,
      flexDirection: "row",
      alignItems: "center",
    },
    count: {
      color: theme.color.textPrimary,
      ...TYPOGRAPHY.Body6_Regular_14,
    },
  });
  return { styles };
};
