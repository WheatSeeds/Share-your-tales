import { ViewStyle } from "react-native";

import { createStyles } from "./styles";

type GetStylesProps = {
  style?: ViewStyle;
};

export const getStyles = ({ style }: GetStylesProps) => {
  const { styles } = createStyles();
  return {
    root: [styles.root, style],
  };
};
