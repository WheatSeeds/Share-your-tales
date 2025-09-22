import { ViewStyle } from "react-native";

import { Theme } from "../../../../shared/lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
  style?: ViewStyle;
};

export const getStyles = ({ theme, style }: GetStylesProps) => {
  const { styles } = createStyles(theme);
  return {
    root: [styles.root, style],
    top: styles.top,
    bottom: styles.bottom,
    nav: styles.nav,
    profile: styles.profile,
    text: styles.text,
  };
};
