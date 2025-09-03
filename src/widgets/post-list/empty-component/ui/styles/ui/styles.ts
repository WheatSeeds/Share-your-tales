import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../../shared/assets/styles/typography";
import { Theme } from "../../../../../../shared/lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      justifyContent: "center",
      alignItems: "center",
      flex: 1,
      gap: 24,
      marginTop: 152,
    },
    text: {
      ...TYPOGRAPHY.Body5_Regular_16,
      color: theme.color.textPrimary,
      textAlign: "center",
    },
  });
  return { styles };
};
