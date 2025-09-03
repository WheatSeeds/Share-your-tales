import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../../assets/styles/typography";
import { Theme } from "../../../../../lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      width: 343,
    },
    label: {
      height: 18,
      color: theme.color.textSecondary,
      ...TYPOGRAPHY.Headline2_Semibold_14,
    },
    inputWrapper: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.color.bgPrimary,
      borderBottomWidth: 2,
    },
    input: {
      flex: 1,
      height: 49,
      ...TYPOGRAPHY.Body5_Regular_16,
    },
    contentLeft: {
      marginRight: 8,
    },
    contentRight: {
      marginLeft: 8,
      flexDirection: "row",
      alignItems: "center",
    },
    caption: {
      marginTop: 6,
      ...TYPOGRAPHY.Body6_Regular_14,
    },
    captionError: {
      color: theme.color.borderNegative,
    },
    captionSuccess: {
      color: theme.color.borderPositive,
    },
  });
  return { styles };
};
