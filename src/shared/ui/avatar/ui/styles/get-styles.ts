import { ViewStyle } from "react-native";

import { Theme } from "../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
  style?: ViewStyle;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);
  return {
    root: styles.root,
    image: styles.image,
    large: styles.large,
    medium: styles.medium,
    small: styles.small,
  };
};
