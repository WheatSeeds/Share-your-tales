import { ViewStyle } from "react-native";

import { Theme } from "../../../../../../shared/lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
  style?: ViewStyle;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);
  return {
    root: styles.root,
    textStyles: styles.text,
  };
};
