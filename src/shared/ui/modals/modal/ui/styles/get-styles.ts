import { Theme } from "../../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);

  return {
    modalOverlay: styles.modalOverlay,
    modalInner: styles.modalInner,
    modalBase: styles.modalBase,
  };
};
