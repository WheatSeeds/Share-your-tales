import { Theme } from "../../../../shared/lib/theme/types/types";
import { createStyles } from "./styles";

type GetStylesProps = {
  theme: Theme;
};

export const getStyles = ({ theme }: GetStylesProps) => {
  const { styles } = createStyles(theme);

  return {
    preview: styles.preview,
    details: styles.details,
    image: styles.image,
    content: styles.content,
    title: styles.title,
    date: styles.date,
    header: styles.header,
    footer: styles.footer,
  };
};
