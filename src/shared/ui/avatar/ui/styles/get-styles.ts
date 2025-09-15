import { ViewStyle } from "react-native";

import { Theme } from "../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
  style?: ViewStyle;
};

export const getStyles = ({ theme, style }: GetStylesProps) => {
  const { styles } = createStyles(theme);
  return {
    root: [styles.root, style],
    image: styles.image,
    large: styles.large,
    medium: styles.medium,
    small: styles.small,
  };
};
