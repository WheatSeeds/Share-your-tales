import { StyleSheet } from "react-native";

import { TYPOGRAPHY } from "../../../../shared/assets/styles/typography";
import { Theme } from "../../../../shared/lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      width: "100%",
      backgroundColor: "white",
      flex: 1,
      justifyContent: "flex-start",
      alignItems: "center",
      paddingBottom: 28,
    },
    fields: {
      gap: 16,
    },
    header: { width: 343, gap: 4, marginBottom: 40, paddingTop: 180 },
    title: {
      alignSelf: "flex-start",
      ...TYPOGRAPHY.Title3_Semibold_32,
      color: theme.color.textPositive,
    },
    subtitle: {
      alignSelf: "flex-start",
      ...TYPOGRAPHY.Body5_Regular_16,
      color: theme.color.textPrimary,
    },
    buttons: {
      flexDirection: "column",
      alignItems: "center",
      gap: 20,
      marginTop: "auto",
    },
    textLink: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
    },
    text: {
      ...TYPOGRAPHY.Body5_Regular_16,
    },
  });
  return { styles };
};
