import { StyleSheet } from "react-native";

import { Theme } from "../../../../shared/lib/theme/types/types";
export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      width: 288,
      height: "100%",
      backgroundColor: theme.color.bgPrimary,
      borderRadius: 0,
    },
  });
  return { styles };
};
