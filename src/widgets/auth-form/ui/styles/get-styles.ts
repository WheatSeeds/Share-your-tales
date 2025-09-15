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
    root: styles.root,
    fields: styles.fields,
    header: styles.header,
    titleStyles: styles.title,
    subtitle: styles.subtitle,
    buttons: [styles.buttons, style],
    textLink: styles.textLink,
    text: styles.text,
  };
};
