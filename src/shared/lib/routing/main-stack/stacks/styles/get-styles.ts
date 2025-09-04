import { Theme } from "../../../../theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);

  return {
    root: styles.root,
  };
};
