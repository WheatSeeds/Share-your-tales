import { StyleSheet } from "react-native";

import { Theme } from "../../../../theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    root: {
      backgroundColor: theme.color.bgPrimary,
    },
  });
  return { styles };
};
