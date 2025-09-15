import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";
import { Theme } from "../../../../shared/lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    preview: {
      height: 364,
      width: 375,
      backgroundColor: theme.color.bgSecondary,
      justifyContent: "center",
      alignItems: "center",
      gap: 12,
    },
    details: {
      gap: 20,
      backgroundColor: theme.color.bgPrimary,
      alignItems: "center",
      flex: 1,
    },
    image: {
      width: 335,
      height: 226,
      borderRadius: 17,
    },
    content: {
      width: 335,
      ...TYPOGRAPHY.Body6_Regular_14,
      color: theme.color.textPrimary,
    },
    title: {
      ...TYPOGRAPHY.Body2_Medium_16,
      color: theme.color.textPrimary,
      flexShrink: 1,
      maxWidth: 250,
    },
    date: {
      ...TYPOGRAPHY.Body6_Regular_14,
      color: theme.color.textSecondary,
    },
    header: {
      flexDirection: "row",
      width: 335,
      justifyContent: "space-between",
    },
    footer: {
      flexDirection: "row",
      width: 335,
      justifyContent: "space-between",
      marginTop: 8,
    },
  });
  return { styles };
};
