import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../assets/styles/typography";
import { Theme } from "../../../../lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      width: 344,
      height: 47,
      borderRadius: 16,
      overflow: "hidden",
      flexDirection: "row",
    },
    tab: {
      width: 172,
      height: 47,
      backgroundColor: theme.color.bgTertiary,
      justifyContent: "center",
      alignItems: "center",
    },
    text: {
      ...TYPOGRAPHY.Body4_Regular_18,
    },
    tabText: {
      color: theme.color.textPrimary,
    },
    tabTextActive: {
      color: theme.color.textContrast,
    },
    tabActive: {
      backgroundColor: theme.color.controlPrimaryInitial,
    },
  });
  return { styles };
};
