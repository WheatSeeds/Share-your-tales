import { Theme } from "../../../../lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);

  return {
    root: styles.root,
    checked: styles.checked,
    label: styles.label,
    radio: styles.radio,
    checkedBg: styles.checkedBg,
    uncheckedBg: styles.uncheckedBg,
  };
};
