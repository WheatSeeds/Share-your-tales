import { StyleProp, ViewStyle } from "react-native";

import { Theme } from "../../../../shared/lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
  style?: StyleProp<ViewStyle>;
};

export const getStyles = ({ theme, style }: GetStylesProps) => {
  const { styles } = createStyles(theme);

  return {
    preview: [styles.preview, style],
    details: [styles.details, style],
    image: styles.image,
    content: styles.content,
    title: styles.title,
    date: styles.date,
    header: styles.header,
    footer: styles.footer,
  };
};
