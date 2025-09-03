import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../assets/styles/typography";
import { Theme } from "../../../../../lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      width: 343,
      height: 166,
      borderWidth: 1,
      borderRadius: 24,
      borderStyle: "dashed",
      borderColor: theme.color.borderDefault,
      justifyContent: "center",
      alignItems: "center",
    },
    image: { width: 343, height: 166 },
    text: {
      color: theme.color.textPrimary,
      ...TYPOGRAPHY.Body3_Medium_14,
    },
    content: {
      gap: 8,
      alignItems: "center",
    },
  });
  return { styles };
};
