import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../assets/styles/typography";
import { Theme } from "../../../../lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      gap: 16,
    },
    radio: { flexDirection: "row", alignItems: "center", gap: 8 },
    checked: {
      backgroundColor: theme.color.controlPrimaryPressed,
      width: 8,
      height: 8,
      borderRadius: 26,
    },
    label: {
      ...TYPOGRAPHY.Body5_Regular_16,
      color: theme.color.textPrimary,
    },
    checkedBg: {
      width: 20,
      height: 20,
      backgroundColor: theme.color.bgTertiary,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
    },
    uncheckedBg: {
      width: 20,
      height: 20,
      borderColor: theme.color.bgTertiary,
      borderWidth: 1,
      borderRadius: 14,
    },
  });
  return { styles };
};
