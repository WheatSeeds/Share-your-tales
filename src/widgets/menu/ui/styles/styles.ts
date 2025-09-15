import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";
import { Theme } from "../../../../shared/lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      flex: 1,
      height: "100%",
      backgroundColor: theme.color.bgPrimary,
      borderRadius: 0,
      alignItems: "center",
      gap: 410,
    },
    text: {
      ...TYPOGRAPHY.Headline1_Semibold_18,
      color: theme.color.textPrimary,
    },
    top: {
      width: 224,
      alignItems: "flex-start",
      marginTop: 80,
      gap: 60,
    },
    bottom: {
      width: 224,
      justifyContent: "flex-start",
    },
    nav: {
      gap: 32,
      width: 224,
      alignItems: "flex-start",
    },
    profile: {
      gap: 12,
    },
  });
  return { styles };
};
