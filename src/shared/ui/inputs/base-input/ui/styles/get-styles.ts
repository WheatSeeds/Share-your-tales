import { Theme } from "../../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);

  return {
    root: styles.root,
    labelStyles: styles.label,
    inputWrapper: styles.inputWrapper,
    input: styles.input,
    contentLeft: styles.contentLeft,
    contentRightStyles: styles.contentRight,
    caption: styles.caption,
    captionError: styles.captionError,
    captionSuccess: styles.captionSuccess,
  };
};
