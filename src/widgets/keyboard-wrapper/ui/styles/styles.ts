import { StyleSheet } from "react-native";

import { Theme } from "../../../../shared/lib/theme/types/types";

export const createStyles = (theme: Theme) => {
  const styles = StyleSheet.create({
    flex: {
      flex: 1,
    },
    root: {
      backgroundColor: theme.color.bgPrimary,
    },
    scroll: {
      flexGrow: 1,
    },
  });
  return { styles };
};
