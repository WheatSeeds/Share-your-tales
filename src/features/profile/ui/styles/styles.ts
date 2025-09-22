import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";
import { Theme } from "../../../../shared/lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      alignItems: "center",
      paddingTop: 12,
    },
    avatarContainer: {
      width: 160,
      height: 160,
      position: "relative",
      marginBottom: 16,
    },
    avatarBtn: {
      position: "absolute",
      right: 0,
      bottom: 0,
      zIndex: 2,
      borderWidth: 1,
    },
    fieldsTitle: {
      ...TYPOGRAPHY.Body1_Medium_18,
      color: theme.color.textPrimary,
      paddingTop: 16,
    },
    fields: {
      width: 343,
      gap: 16,
    },
    submitBtn: {
      position: "absolute",
      right: 16,
    },
  });
  return { styles };
};
