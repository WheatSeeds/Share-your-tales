import { Theme } from "../../../../shared/lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);

  return {
    root: styles.root,
    avatarContainer: styles.avatarContainer,
    avatarBtn: styles.avatarBtn,
    fieldsTitle: styles.fieldsTitle,
    fields: styles.fields,
    submitBtn: styles.submitBtn,
  };
};
