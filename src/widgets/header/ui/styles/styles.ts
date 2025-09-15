import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";
import { Theme } from "../../../../shared/lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      backgroundColor: theme.color.bgPrimary,
    },
    primary: {
      height: 77,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: 16,
    },
    secondary: {
      height: 64,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: 16,
    },
    backButton: {
      position: "absolute",
      left: 19,
    },
    titlePrimary: {
      ...TYPOGRAPHY.Title2_Semibold_32,
      color: theme.color.textPrimary,
      maxWidth: 300,
    },
    titleSecondary: {
      ...TYPOGRAPHY.Headline1_Semibold_18,
      color: theme.color.textPrimary,
    },
  });
  return { styles };
};
