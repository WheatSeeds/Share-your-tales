import { StyleSheet } from "react-native";

import { Theme } from "../../../../shared/lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      gap: 8,
    },
    nav: {
      width: 343,
      height: 89,
      backgroundColor: theme.color.bgPrimary,
      borderRadius: 15,
    },
    datePicker: {
      backgroundColor: theme.color.bgPrimary,
      borderRadius: 15,
      width: 343,
      height: 273,
    },
  });
  return { styles };
};
